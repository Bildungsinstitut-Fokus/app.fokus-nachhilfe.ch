<?php
/**
 * Neue REST API Endpunkte für Fokus Nachhilfe Next.js App
 *
 * INSTALLATION:
 * 1. Diesen Code am Ende von functions.php einfügen
 * 2. ODER als eigenes Plugin erstellen
 *
 * ENDPUNKTE:
 * - GET  /wp-json/fokus/v1/offene-pensen     - Alle offenen Pensen
 * - GET  /wp-json/fokus/v1/meine-pensen      - Laufende Pensen des Users
 * - GET  /wp-json/fokus/v1/meine-bewerbungen - Bewerbungen des Users
 * - POST /wp-json/fokus/v1/bewerbung         - Neue Bewerbung erstellen
 */

// ============================================================
// ENDPUNKT 1: Offene Pensen (öffentlich)
// ============================================================

add_action('rest_api_init', function() {
    register_rest_route('fokus/v1', '/offene-pensen', [
        'methods'  => 'GET',
        'callback' => 'fokus_get_offene_pensen',
        'permission_callback' => '__return_true', // Öffentlich
        'args' => [
            'kanton' => [
                'default' => '',
                'sanitize_callback' => 'sanitize_text_field',
            ],
            'schulstufe' => [
                'default' => '',
                'sanitize_callback' => 'sanitize_text_field',
            ],
            'fach' => [
                'default' => '',
                'sanitize_callback' => 'sanitize_text_field',
            ],
            'per_page' => [
                'default' => 20,
                'sanitize_callback' => 'absint',
            ],
            'page' => [
                'default' => 1,
                'sanitize_callback' => 'absint',
            ],
        ],
    ]);
});

function fokus_get_offene_pensen($request) {
    $kanton = $request->get_param('kanton');
    $schulstufe = $request->get_param('schulstufe');
    $fach = $request->get_param('fach');
    $per_page = min($request->get_param('per_page'), 100); // Max 100
    $page = $request->get_param('page');

    $meta_query = [
        'relation' => 'AND',
        [
            'key'     => 'status',
            'value'   => 'offen',
            'compare' => '=',
        ],
    ];

    if ($kanton) {
        $meta_query[] = [
            'key'     => 'kanton',
            'value'   => $kanton,
            'compare' => '=',
        ];
    }

    if ($schulstufe) {
        $meta_query[] = [
            'key'     => 'schulstufe',
            'value'   => $schulstufe,
            'compare' => 'LIKE',
        ];
    }

    // Fächer-Filter (falls als serialized array gespeichert)
    if ($fach) {
        $meta_query[] = [
            'key'     => 'faecher',
            'value'   => $fach,
            'compare' => 'LIKE',
        ];
    }

    $args = [
        'post_type'      => 'pensum',
        'post_status'    => 'publish',
        'posts_per_page' => $per_page,
        'paged'          => $page,
        'meta_query'     => $meta_query,
        'orderby'        => 'date',
        'order'          => 'DESC',
    ];

    $query = new WP_Query($args);

    $data = array_map(function($post) {
        // Bewerbungen zählen (via JetEngine Relation oder meta)
        $bewerbungen_count = fokus_count_bewerbungen_for_pensum($post->ID);

        return [
            'id'              => $post->ID,
            'title'           => $post->post_title,
            'date'            => $post->post_date,
            'published_ago'   => human_time_diff(strtotime($post->post_date)) . ' ago',
            'pensum_nummer'   => get_post_meta($post->ID, 'pensum_nummer', true),
            'plz'             => get_post_meta($post->ID, 'plz', true),
            'ort'             => get_post_meta($post->ID, 'ort', true),
            'kanton'          => get_post_meta($post->ID, 'kanton', true),
            'schulstufe'      => get_post_meta($post->ID, 'schulstufe', true),
            'faecher'         => maybe_unserialize(get_post_meta($post->ID, 'faecher', true)),
            'anzahl_lektionen'=> (int) get_post_meta($post->ID, 'anzahl_lektionen', true),
            'dauer_pro_lektion' => (int) get_post_meta($post->ID, 'dauer_pro_lektion', true),
            'verfuegbarkeit'  => get_post_meta($post->ID, 'verfuegbarkeit', true),
            'preis_pro_90min' => (int) get_post_meta($post->ID, 'preis_pro_90min', true),
            'bewerbungen_count' => $bewerbungen_count,
        ];
    }, $query->posts);

    return rest_ensure_response([
        'data'   => $data,
        'total'  => $query->found_posts,
        'pages'  => ceil($query->found_posts / $per_page),
        'page'   => $page,
    ]);
}

// Helper: Bewerbungen zählen
function fokus_count_bewerbungen_for_pensum($pensum_id) {
    global $wpdb;

    // Option 1: Wenn Bewerbungen als CCT mit pensum_id Feld
    $table = $wpdb->prefix . 'jet_cct_bewerbung';
    if ($wpdb->get_var("SHOW TABLES LIKE '$table'") === $table) {
        return (int) $wpdb->get_var($wpdb->prepare(
            "SELECT COUNT(*) FROM $table WHERE pensum_id = %d AND status != 'zurueckgezogen'",
            $pensum_id
        ));
    }

    // Option 2: Via JetEngine Relation
    // return count(jet_engine()->relations->get_related_items([
    //     'relation_id' => 123, // Relation ID anpassen
    //     'parent_id'   => $pensum_id,
    // ]));

    return 0;
}


// ============================================================
// ENDPUNKT 2: Meine Pensen (eingeloggter Lehrer)
// ============================================================

add_action('rest_api_init', function() {
    register_rest_route('fokus/v1', '/meine-pensen', [
        'methods'  => 'GET',
        'callback' => 'fokus_get_meine_pensen',
        'permission_callback' => 'is_user_logged_in',
        'args' => [
            'status' => [
                'default' => 'aktiv',
                'sanitize_callback' => 'sanitize_text_field',
            ],
        ],
    ]);
});

function fokus_get_meine_pensen($request) {
    $user_id = get_current_user_id();
    $status = $request->get_param('status');

    // Lehrerverträge des Users finden
    $args = [
        'post_type'      => 'lehrervertrag',
        'post_status'    => 'publish',
        'posts_per_page' => -1,
        'meta_query'     => [
            'relation' => 'AND',
            [
                'key'     => '_jet_engine_user_id', // Oder das korrekte Meta-Feld
                'value'   => $user_id,
                'compare' => '=',
            ],
        ],
    ];

    // Status-Filter
    if ($status === 'aktiv') {
        $args['meta_query'][] = [
            'key'     => 'status',
            'value'   => 'aktiv',
            'compare' => '=',
        ];
    }

    $query = new WP_Query($args);

    $data = array_map(function($post) {
        return [
            'id'            => $post->ID,
            'pensum_nummer' => get_post_meta($post->ID, 'pensum_nummer', true),
            'title'         => $post->post_title,
            'status'        => get_post_meta($post->ID, 'status', true),
            'adresse'       => get_post_meta($post->ID, 'adresse', true),
            'plz'           => get_post_meta($post->ID, 'plz', true),
            'ort'           => get_post_meta($post->ID, 'ort', true),
            // Weitere Felder nach Bedarf
        ];
    }, $query->posts);

    return rest_ensure_response([
        'data'  => $data,
        'total' => count($data),
    ]);
}


// ============================================================
// ENDPUNKT 3: Meine Bewerbungen (eingeloggter Lehrer)
// ============================================================

add_action('rest_api_init', function() {
    register_rest_route('fokus/v1', '/meine-bewerbungen', [
        'methods'  => 'GET',
        'callback' => 'fokus_get_meine_bewerbungen',
        'permission_callback' => 'is_user_logged_in',
        'args' => [
            'status' => [
                'default' => '',
                'sanitize_callback' => 'sanitize_text_field',
            ],
        ],
    ]);
});

function fokus_get_meine_bewerbungen($request) {
    global $wpdb;

    $user_id = get_current_user_id();
    $status = $request->get_param('status');

    // CCT Tabelle abfragen
    $table = $wpdb->prefix . 'jet_cct_bewerbung';

    $sql = "SELECT * FROM $table WHERE cct_author_id = %d";
    $params = [$user_id];

    if ($status) {
        $sql .= " AND status = %s";
        $params[] = $status;
    }

    $sql .= " ORDER BY cct_created DESC";

    $bewerbungen = $wpdb->get_results($wpdb->prepare($sql, ...$params));

    $data = array_map(function($row) {
        // Pensum-Daten holen
        $pensum = null;
        if (!empty($row->pensum_id)) {
            $pensum_post = get_post($row->pensum_id);
            if ($pensum_post) {
                $pensum = [
                    'id'            => $pensum_post->ID,
                    'title'         => $pensum_post->post_title,
                    'pensum_nummer' => get_post_meta($pensum_post->ID, 'pensum_nummer', true),
                    'plz'           => get_post_meta($pensum_post->ID, 'plz', true),
                    'ort'           => get_post_meta($pensum_post->ID, 'ort', true),
                ];
            }
        }

        return [
            'id'          => $row->_ID,
            'status'      => $row->status,
            'created'     => $row->cct_created,
            'created_formatted' => date_i18n('d.m.Y', strtotime($row->cct_created)),
            'pensum'      => $pensum,
        ];
    }, $bewerbungen);

    return rest_ensure_response([
        'data'  => $data,
        'total' => count($data),
    ]);
}


// ============================================================
// ENDPUNKT 4: Neue Bewerbung erstellen
// ============================================================

add_action('rest_api_init', function() {
    register_rest_route('fokus/v1', '/bewerbung', [
        'methods'  => 'POST',
        'callback' => 'fokus_create_bewerbung',
        'permission_callback' => 'is_user_logged_in',
        'args' => [
            'pensum_id' => [
                'required' => true,
                'sanitize_callback' => 'absint',
            ],
            'verfuegbarkeit' => [
                'default' => '',
                'sanitize_callback' => 'sanitize_textarea_field',
            ],
            'motivation' => [
                'default' => '',
                'sanitize_callback' => 'sanitize_textarea_field',
            ],
        ],
    ]);
});

function fokus_create_bewerbung($request) {
    global $wpdb;

    $user_id = get_current_user_id();
    $pensum_id = $request->get_param('pensum_id');

    // Prüfe ob Pensum existiert
    $pensum = get_post($pensum_id);
    if (!$pensum || $pensum->post_type !== 'pensum') {
        return new WP_Error('invalid_pensum', 'Pensum nicht gefunden.', ['status' => 404]);
    }

    // Prüfe ob bereits beworben
    $table = $wpdb->prefix . 'jet_cct_bewerbung';
    $existing = $wpdb->get_var($wpdb->prepare(
        "SELECT _ID FROM $table WHERE cct_author_id = %d AND pensum_id = %d",
        $user_id,
        $pensum_id
    ));

    if ($existing) {
        return new WP_Error('already_applied', 'Du hast dich bereits auf dieses Pensum beworben.', ['status' => 400]);
    }

    // Bewerbung erstellen
    $wpdb->insert($table, [
        'cct_author_id'   => $user_id,
        'cct_status'      => 'publish',
        'cct_created'     => current_time('mysql'),
        'cct_modified'    => current_time('mysql'),
        'pensum_id'       => $pensum_id,
        'status'          => 'offen',
        'verfuegbarkeit'  => $request->get_param('verfuegbarkeit'),
        'motivation'      => $request->get_param('motivation'),
    ]);

    $bewerbung_id = $wpdb->insert_id;

    if (!$bewerbung_id) {
        return new WP_Error('db_error', 'Fehler beim Erstellen der Bewerbung.', ['status' => 500]);
    }

    // Optional: Benachrichtigung senden, HubSpot Ticket erstellen, etc.
    // do_action('fokus_neue_bewerbung', $bewerbung_id, $pensum_id, $user_id);

    return rest_ensure_response([
        'success' => true,
        'id'      => $bewerbung_id,
        'message' => 'Bewerbung erfolgreich eingereicht.',
    ]);
}


// ============================================================
// HELPER: CORS Headers (falls nötig)
// ============================================================

add_action('rest_api_init', function() {
    remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
    add_filter('rest_pre_serve_request', function($value) {
        // Erlaube Anfragen von Next.js App
        $allowed_origins = [
            'https://app.fokus-nachhilfe.ch',
            'http://localhost:3000',
        ];

        $origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';

        if (in_array($origin, $allowed_origins)) {
            header('Access-Control-Allow-Origin: ' . $origin);
            header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
            header('Access-Control-Allow-Credentials: true');
            header('Access-Control-Allow-Headers: Authorization, Content-Type');
        }

        return $value;
    });
}, 15);
