<?php
/**
 * Template: POST Endpunkt für Daten erstellen/updaten
 *
 * Verwendung:
 * 1. Kopiere diesen Code
 * 2. Ersetze {POST_TYPE} mit deinem Post Type
 * 3. Ersetze {endpoint_name} mit dem Endpunkt-Namen
 * 4. Passe die Felder an
 * 5. Füge in functions.php oder Plugin ein
 */

// Endpunkt registrieren
add_action('rest_api_init', function() {
    // CREATE
    register_rest_route('fokus/v1', '/{endpoint_name}', [
        'methods'  => 'POST',
        'callback' => 'fokus_create_{endpoint_name}',
        'permission_callback' => 'fokus_{endpoint_name}_permissions',
        'args' => [
            'title' => [
                'required' => true,
                'sanitize_callback' => 'sanitize_text_field',
            ],
            // Weitere Pflichtfelder hier
        ],
    ]);

    // UPDATE
    register_rest_route('fokus/v1', '/{endpoint_name}/(?P<id>\d+)', [
        'methods'  => 'PUT',
        'callback' => 'fokus_update_{endpoint_name}',
        'permission_callback' => 'fokus_{endpoint_name}_permissions',
    ]);

    // DELETE
    register_rest_route('fokus/v1', '/{endpoint_name}/(?P<id>\d+)', [
        'methods'  => 'DELETE',
        'callback' => 'fokus_delete_{endpoint_name}',
        'permission_callback' => 'fokus_{endpoint_name}_permissions',
    ]);
});

/**
 * Permission Callback
 */
function fokus_{endpoint_name}_permissions($request) {
    // Nur eingeloggte User
    if (!is_user_logged_in()) {
        return new WP_Error(
            'rest_forbidden',
            'Du musst eingeloggt sein.',
            ['status' => 401]
        );
    }

    // Optional: Prüfe ob User berechtigt ist
    // $user_id = get_current_user_id();
    // $post_id = $request->get_param('id');
    // if ($post_id && get_post_field('post_author', $post_id) != $user_id) {
    //     return new WP_Error('rest_forbidden', 'Keine Berechtigung.', ['status' => 403]);
    // }

    return true;
}

/**
 * CREATE Callback
 */
function fokus_create_{endpoint_name}($request) {
    $user_id = get_current_user_id();
    $params = $request->get_params();

    // Validierung
    if (empty($params['title'])) {
        return new WP_Error(
            'missing_field',
            'Titel ist erforderlich.',
            ['status' => 400]
        );
    }

    // Post erstellen
    $post_id = wp_insert_post([
        'post_type'   => '{POST_TYPE}',
        'post_title'  => $params['title'],
        'post_status' => 'publish',
        'post_author' => $user_id,
    ]);

    if (is_wp_error($post_id)) {
        return $post_id;
    }

    // Meta-Felder speichern
    if (!empty($params['field_1'])) {
        update_post_meta($post_id, 'field_1', sanitize_text_field($params['field_1']));
    }
    if (!empty($params['field_2'])) {
        update_post_meta($post_id, 'field_2', sanitize_text_field($params['field_2']));
    }

    // Relations erstellen (JetEngine)
    // jet_engine()->relations->get_relations_for_post($post_id);

    return rest_ensure_response([
        'success' => true,
        'id'      => $post_id,
        'message' => 'Erfolgreich erstellt.',
    ]);
}

/**
 * UPDATE Callback
 */
function fokus_update_{endpoint_name}($request) {
    $post_id = $request->get_param('id');
    $params = $request->get_params();

    // Prüfe ob Post existiert
    $post = get_post($post_id);
    if (!$post || $post->post_type !== '{POST_TYPE}') {
        return new WP_Error(
            'not_found',
            'Eintrag nicht gefunden.',
            ['status' => 404]
        );
    }

    // Post updaten
    $update_args = ['ID' => $post_id];

    if (!empty($params['title'])) {
        $update_args['post_title'] = sanitize_text_field($params['title']);
    }
    if (!empty($params['status'])) {
        $update_args['post_status'] = sanitize_text_field($params['status']);
    }

    wp_update_post($update_args);

    // Meta-Felder updaten
    if (isset($params['field_1'])) {
        update_post_meta($post_id, 'field_1', sanitize_text_field($params['field_1']));
    }

    return rest_ensure_response([
        'success' => true,
        'id'      => $post_id,
        'message' => 'Erfolgreich aktualisiert.',
    ]);
}

/**
 * DELETE Callback
 */
function fokus_delete_{endpoint_name}($request) {
    $post_id = $request->get_param('id');

    // Prüfe ob Post existiert
    $post = get_post($post_id);
    if (!$post || $post->post_type !== '{POST_TYPE}') {
        return new WP_Error(
            'not_found',
            'Eintrag nicht gefunden.',
            ['status' => 404]
        );
    }

    // Soft delete (in Papierkorb)
    wp_trash_post($post_id);

    // Oder: Hard delete
    // wp_delete_post($post_id, true);

    return rest_ensure_response([
        'success' => true,
        'message' => 'Erfolgreich gelöscht.',
    ]);
}
