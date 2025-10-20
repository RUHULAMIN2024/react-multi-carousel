<?php

/**
 * Plugin Name: React Multi Carousel 
 * Description: Short description of the plugin
 * Version: 1.0.0
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: react-multi-carousel
 * @fs_premium_only /freemius
 * @fs_free_only /freemius-lite
 */

// ABS PATH
if (!defined('ABSPATH')) {
	exit;
}








if (function_exists('rmc_fs')) {
	// rmc_fs()->set_basename(true, __FILE__);

	register_activation_hook(__FILE__, function () {
		if (is_plugin_active('react-multi-carousel/react-multi-carousel.php')) {
			deactivate_plugins('react-multi-carousel/react-multi-carousel.php');
		}
		if (is_plugin_active('react-multi-carousel-pro/react-multi-carousel.php')) {
			deactivate_plugins('react-multi-carousel-pro/react-multi-carousel.php');
		}
	});
} else {
	define('RARMC_VERSION', isset($_SERVER['HTTP_HOST']) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '1.0.0');
	define('RARMC_DIR_URL', plugin_dir_url(__FILE__));
	define('RARMC_DIR_PATH', plugin_dir_path(__FILE__));
	define('RARMC_HAS_PRO', file_exists(dirname(__FILE__) . '/freemius/start.php'));



	if (! function_exists('rmc_fs')) {
		function rmc_fs()
		{
			global $rmc_fs;

			if (! isset($rmc_fs)) {
				if (RARMC_HAS_PRO) {
					require_once dirname(__FILE__) . '/freemius/start.php';
				} else {
					require_once dirname(__FILE__) . '/freemius-lite/start.php';
				}

				$rarmcConfig =	array(
					'id'                  => '21300',
					'slug'                => 'react-multi-carousel',
					'premium_slug'        => 'react-multi-carousel-pro',
					'type'                => 'plugin',
					'public_key'          => 'pk_9121e897031a490e090c93d6eafd9',
					'is_premium'          => true,
					'premium_suffix'      => 'Pro',
					// If your plugin is a serviceware, set this option to false.
					'has_premium_version' => true,
					'has_addons'          => false,
					'has_paid_plans'      => true,
					// Automatically removed in the free version. If you're not using the
					// auto-generated free version, delete this line before uploading to wp.org.
					'wp_org_gatekeeper'   => 'OA7#BoRiBNqdf52FvzEf!!074aRLPs8fspif$7K1#4u4Csys1fQlCecVcUTOs2mcpeVHi#C2j9d09fOTvbC0HloPT7fFee5WdS3G',
					'trial'               => array(
						'days'               => 3,
						'is_require_payment' => true,
					),
					'menu'                => array(
						'slug'           => 'edit.php?post_type=rarmc',
						'first-path'     => 'edit.php?post_type=rarmc',
						'support'        => false,
					),
				);


				$rmc_fs = RARMC_HAS_PRO ? fs_dynamic_init($rarmcConfig) : fs_lite_dynamic_init($rarmcConfig);
			}

			return $rmc_fs;
		}

		// Init Freemius.
		rmc_fs();
		// Signal that SDK was initiated.
		do_action('rmc_fs_loaded');
	}

	// ... Your plugin's main file logic ...


	function rarmcIsPremium()
	{
		return RARMC_HAS_PRO ? rmc_fs()->can_use_premium_code() : false;
	};


	require_once RARMC_DIR_PATH . 'includes/admin/CPT.php';
	require_once(RARMC_DIR_PATH . 'includes/admin/Menu.php');


	if (!class_exists('RARMCPlugin')) {
		class RARMCPlugin
		{
			function __construct()
			{
				add_action('init', [$this, 'onInit']);



				add_action('wp_ajax_rarmcPremiumChecker', [$this, 'rarmcPremiumChecker']);
				add_action('wp_ajax_nopriv_rarmcPremiumChecker', [$this, 'rarmcPremiumChecker']);
				add_action('admin_init', [$this, 'registerSettings']);
				add_action('rest_api_init', [$this, 'registerSettings']);
			}


			function rarmcPremiumChecker()
			{
				$nonce = sanitize_text_field(wp_unslash($_POST['_wpnonce'] ?? ''));

				if (!wp_verify_nonce($nonce, 'wp_ajax')) {
					wp_send_json_error('Invalid Request');
				}

				wp_send_json_success([
					'isPipe' => rarmcIsPremium()
				]);
			}

			function registerSettings()
			{
				register_setting('rarmcUtils', 'rarmcUtils', [
					'show_in_rest' => [
						'name' => 'rarmcUtils',
						'schema' => ['type' => 'string']
					],
					'type' => 'string',
					'default' => wp_json_encode(['nonce' => wp_create_nonce('wp_ajax')]),
					'sanitize_callback' => 'sanitize_text_field'
				]);
			}



			function onInit()
			{
				register_block_type(__DIR__ . '/build');
			}
		}

		new RARMCPlugin();
	}
}
