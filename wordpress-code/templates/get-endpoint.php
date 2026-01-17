<?php
/**
 * Template: GET Endpunkt für Custom Post Type
 *
 * Verwendung:
 * 1. Kopiere diesen Code
 * 2. Ersetze {POST_TYPE} mit deinem Post Type (z.B. "pensum")
 * 3. Ersetze {endpoint_name} mit dem Endpunkt-Namen
 * 4. Passe die Meta-Felder an
 * 5. Füge in functions.php oder Plugin ein
 */

// Endpunkt registrieren
add_action('rest_api_init', function() {
    register_rest_route('fokus/v1', '/{endpoint_name}', [
        'methods'  => 'GET',
        'callback' => 'fokus_get_{endpoint_name}',
        'permission_callback' => 'fokus_check_permissions',
        'args' => [
            'status' => [
                'default' => 'publish',
                'sanitize_callback' => 'sanitize_text_field',
            ],
            'per_page' => [
                'default' => 10,
                'sanitize_callback' => 'absint',
            ],
            'page' => [
                'default' => 1,
                'sanitize_callback' => 'absint',
            ],
            // Füge hier weitere Filter-Parameter hinzu
        ],
    ]);
});

/**
 * Permission Callback
 * Passe an je nach Anforderung (public, logged_in, admin, etc.)
 */
function fokus_check_permissions($request) {
    // Option 1: Öffentlich zugänglich
    // return true;

    // Option 2: Nur eingeloggte User
    return is_user_logged_in();

    // Option 3: Nur bestimmte Rolle
    // return current_user_can('edit_posts');
}

/**
 * Callback Funktion
 */
function fokus_get_{endpoint_name}($request) {
    $status = $request->get_param('status');
    $per_page = $request->get_param('per_page');
    $page = $request->get_param('page');

    // Query erstellen
    $args = [
        'post_type'      => '{POST_TYPE}',
        'post_status'    => $status,
        'posts_per_page' => $per_page,
        'paged'          => $page,
        // Meta Query für Filter
        // 'meta_query' => [
        //     [
        //         'key'     => 'status',
        //         'value'   => 'offen',
        //         'compare' => '=',
        //     ],
        // ],
    ];

    $query = new WP_Query($args);
    $posts = $query->posts;
    $total = $query->found_posts;

    // Response formatieren
    $data = array_map(function($post) {
        return [
            'ID'         => $post->ID,
            'title'      => $post->post_title,
            'status'     => $post->post_status,
            'date'       => $post->post_date,
            'modified'   => $post->post_modified,
            // Meta-Felder
            'meta'       => [
                // Passe diese Felder an deinen Post Type an
                'field_1' => get_post_meta($post->ID, 'field_1', true),
                'field_2' => get_post_meta($post->ID, 'field_2', true),
                // JetEngine Meta-Felder
                // 'je_field' => jet_engine()->relations->get_related_items([...]),
            ],
        ];
    }, $posts);

    return rest_ensure_response([
        'data'  => $data,
        'total' => $total,
        'pages' => ceil($total / $per_page),
        'page'  => $page,
    ]);
}
