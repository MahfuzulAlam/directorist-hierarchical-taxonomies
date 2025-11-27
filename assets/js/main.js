/**
 * Main JS for Directorist Hierarchical Taxonomies.
 * Handles cascading dropdowns for categories and locations both on search and add-listing pages.
 */

jQuery(document).ready(function ($) {

  // Initialize all cascading dropdown functionalities
  initSearchFormCategoryDropdowns();
  initAddListingCategoryDropdowns();
  initSearchFormLocationDropdowns();
  // initAddListingLocationDropdowns(); // Place here if separate Add Listing location dropdowns needed

  /**
   * Handles cascading category dropdowns on the Directorist search form.
   */
  function initSearchFormCategoryDropdowns() {
    // Initialize select2 dropdowns
    $('.directorist-search-form #at_biz_dir-categories_parent').select2();
    $('.directorist-search-form #at_biz_dir-categories_child').select2();

    // Handle parent category change
    $('.directorist-search-form select[name="in_cat_parent"]').on('change', function () {
      var parentValue = $(this).val();
      var categoryChildrenRaw = $("#category_children").val();
      var categoryChildren = [];

      // Parse category children object if available
      if (categoryChildrenRaw) {
        var allChildren = JSON.parse(categoryChildrenRaw);
        categoryChildren = allChildren[parentValue] || [];
      }

      var $catChild = $('select[name="in_cat_child"]');

      // Clear and repopulate child dropdown
      $catChild.empty();

      var options = [];
      if (categoryChildren.length > 0) {
        categoryChildren.forEach(function (child) {
          options.push({
            id: child.term_id,
            text: child.name
          });
        });
        $('.directorist-search-sub-category').show();
      } else {
        $('.directorist-search-sub-category').hide();
      }
      // Initialize select2 with new options
      $catChild.select2({
        data: options
      });
      $catChild.val(null).trigger('change');

      // Set parent value in hidden input
      $('input[name="in_cat"]').val(parentValue);
    });

    // Handle child selection change
    $('.directorist-search-form select[name="in_cat_child"]').on('change', function (e) {
      e.preventDefault();
      var childValue = $(this).val();
      // Set child value in hidden input
      $('input[name="in_cat"]').val(childValue);
    });
  }

  /**
   * Handles cascading category dropdowns on the add listing form.
   */
  function initAddListingCategoryDropdowns() {
    // Initialize select2 dropdowns
    $('#directorist-add-listing-form #at_biz_dir-categories_parent').select2();
    $('#directorist-add-listing-form #at_biz_dir-categories_child').select2();

    // Handle parent category change
    $('#directorist-add-listing-form select[name="admin_category_select_parent"]').on('change', function () {
      var parentValue = $(this).val();
      var categoryChildrenRaw = $("#category_children").val();
      var categoryChildren = [];

      // Parse category children object if available
      if (categoryChildrenRaw) {
        var allChildren = JSON.parse(categoryChildrenRaw);
        categoryChildren = allChildren[parentValue] || [];
      }

      var $catChild = $('select[name="admin_category_select_child[]"]');

      // Clear and repopulate child dropdown
      $catChild.empty();

      var options = [];
      if (categoryChildren.length > 0) {
        categoryChildren.forEach(function (child) {
          options.push({
            id: child.term_id,
            text: child.name
          });
        });
        $('.directorist-form-sub-categories-field').css({ visibility: 'visible', height: 'auto' });
      } else {
        $('.directorist-form-sub-categories-field').css({ visibility: 'hidden', height: '0' });
      }
      // Initialize select2 with new options
      $catChild.select2({
        data: options
      });
      $catChild.val(null).trigger('change');

      // Trigger change on main hidden category field (for Directorist value sync)
      $('#at_biz_dir-categories').val(parentValue).trigger('change');
    });

    // Handle child selection change
    $('#directorist-add-listing-form #at_biz_dir-categories_child').on('change', function (e) {
      e.preventDefault();
      var childValue = $(this).val();
      // Set value on hidden category field
      $('#at_biz_dir-categories').val(childValue).trigger('change');
    });
  }


  /**
   * Handles cascading location dropdowns on the Directorist search form.
   * Follows the same structure as category dropdowns.
   */
  function initSearchFormLocationDropdowns() {
    // Initialize select2 dropdowns for location fields
    $('.directorist-search-location select').select2();

    // Handle country (parent) change
    $('.directorist-search-location-country select').on('change', function () {
      var parentValue = $(this).val();
      var locationChildrenRaw = $('#location_children').val();
      var locationChildren = [];

      if (locationChildrenRaw) {
        var allChildren = JSON.parse(locationChildrenRaw);
        locationChildren = allChildren[parentValue] || [];
      }

      var $stateSelect = $('.directorist-search-sub-location-state select');
      var $citySelect = $('.directorist-search-sub-location-city select');

      // Clear and repopulate state dropdown
      $stateSelect.empty();
      $citySelect.empty();

      var stateOptions = [];
      stateOptions.push({ id: 0, text: 'State' });
      if (locationChildren.length > 0) {
        locationChildren.forEach(function (child) {
          stateOptions.push({
            id: child.term_id,
            text: child.name
          });
        });
        //$('.directorist-search-sub-location-state').css({ visibility: 'visible', height: 'auto' });
        $('.directorist-search-sub-location-state').show();
      } else {
        $('.directorist-search-sub-location-state').hide();
      }

      // Initialize select2 with new state options
      $stateSelect.select2({
        data: stateOptions
      });
      $stateSelect.val(null).trigger('change');

      // Clear city dropdown if state changed
      $citySelect.select2({
        data: [{ id: 0, text: 'City' }]
      });
      $citySelect.val(null).trigger('change');

      // Set parent value in hidden location input
      $('input[name="in_loc"]').val(parentValue);
    });

    // Handle state (child) change
    $('.directorist-search-sub-location-state select').on('change', function () {
      var stateValue = $(this).val();
      var cityChildrenRaw = $('#location_city').val();
      var cityChildren = [];

      if (cityChildrenRaw) {
        var allCities = JSON.parse(cityChildrenRaw);
        cityChildren = allCities[stateValue] || [];
      }

      var $citySelect = $('.directorist-search-sub-location-city select');
      $citySelect.empty();

      var cityOptions = [];
      cityOptions.push({ id: 0, text: 'City' });
      if (cityChildren.length > 0) {
        cityChildren.forEach(function (child) {
          cityOptions.push({
            id: child.term_id,
            text: child.name
          });
        });
        //$('.directorist-search-sub-location-city').css({ visibility: 'visible', height: 'auto' });
        $('.directorist-search-sub-location-city').show();
      } else {
        $('.directorist-search-sub-location-city').hide();
      }

      $citySelect.select2({
        data: cityOptions
      });
      $citySelect.val(null).trigger('change');

      // Set state value in hidden location input
      $('input[name="in_loc"]').val(stateValue);
    });

    // Handle city selection change
    $('.directorist-search-sub-location-city select').on('change', function () {
      var cityValue = $(this).val();
      // Set city value in hidden input
      $('input[name="in_loc"]').val(cityValue);
    });
  }

});
