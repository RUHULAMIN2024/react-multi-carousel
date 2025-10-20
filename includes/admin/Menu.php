<?php

if (!defined('ABSPATH')) {
    exit;
}



if (!class_exists('rarmcAdminMenu')) {

    class rarmcAdminMenu
    {

        public function __construct()
        {
            add_action('admin_enqueue_scripts', [$this, 'adminEnqueueScripts']);
            add_action('admin_menu', [$this, 'adminMenu']);
        }

        public function adminEnqueueScripts($hook)
        {



            if ('rarmc_page_react-multi-carousel-help' === $hook) {

                wp_enqueue_style('rarmc-admin-style', RARMC_DIR_URL . 'build/admin-dashboard.css', false, RARMC_VERSION);
                wp_enqueue_script('rarmc-admin-script', RARMC_DIR_URL . 'build/admin-dashboard.js', ['react', 'react-dom', 'wp-data', "wp-api", "wp-util", "wp-i18n"], RARMC_VERSION, true);
            }
        }

        public function adminMenu()
        {


            add_submenu_page(
                "edit.php?post_type=rarmc",
                __('Help & Demo - React Multi Carousel', 'react-multi-carousel'),
                __('Help & Demo', 'react-multi-carousel'),
                'manage_options',
                'react-multi-carousel-help',
                [$this, 'renderHelpAndDemoPage'],

            );
        }




        public function renderHelpAndDemoPage()
        {
?>
            <div
                id='rarmcHelpAndDemo'
                data-info='<?php echo esc_attr(wp_json_encode([
                                'version' => RARMC_VERSION,
                                'isPremium' => rarmcIsPremium(),
                                'hasPro' => RARMC_HAS_PRO
                            ])); ?>'></div>
<?php
        }
    }
    new rarmcAdminMenu();
}
