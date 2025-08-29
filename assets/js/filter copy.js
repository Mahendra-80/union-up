
// 16-09-2024
document.addEventListener('DOMContentLoaded', function () {
    const dpBtn = document.getElementById('multiSelectDropdown');
    const allFiltersContainer = document.getElementById('all-filters');
    const selectedFiltersContainer = document.getElementById('selected-filters');
    const dropdownMenu = dpBtn.nextElementSibling; // Get the dropdown menu that is the next sibling of the button

    function handleCB(event) {
        const checkbox = event.target;
        const filterValue = checkbox.value;

        if (checkbox.checked) {
            // Move the checkbox to the selected filters section
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <label>
                    <input type="checkbox" class="filter" value="${filterValue}" checked> ${filterValue}
                </label>`;
            selectedFiltersContainer.appendChild(listItem);

            // Remove the original checkbox from the ALL FILTERS section
            checkbox.closest('li').remove();

            // Add the change event to the new checkbox
            listItem.querySelector('input').addEventListener('change', handleCB);
        } else {
            // Move the checkbox back to the ALL FILTERS section
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <label>
                    <input type="checkbox" class="filter" value="${filterValue}"> ${filterValue}
                </label>`;
            allFiltersContainer.appendChild(listItem);

            // Remove the checkbox from the SELECTED FILTERS section
            checkbox.closest('li').remove();

            // Add the change event to the new checkbox
            listItem.querySelector('input').addEventListener('change', handleCB);
        }

        // Update the dropdown button text
        updateButtonText();
    }

    function updateButtonText() {
        const selectedCheckboxes = selectedFiltersContainer.querySelectorAll('input[type="checkbox"]:checked');
        const selectedValues = Array.from(selectedCheckboxes).map(cb => cb.value); // Get values of selected checkboxes

        if (selectedValues.length === 0) {
            dpBtn.innerText = 'Select';
        } else if (selectedValues.length <= 3) {
            // Show all selected filters if 3 or fewer are selected
            dpBtn.innerText = selectedValues.join(', ');
        } else {
            // Show the first two selected filters and the count of remaining
            const firstTwo = selectedValues.slice(0, 2).join(', ');
            const remainingCount = selectedValues.length - 2;
            dpBtn.innerText = `${firstTwo}, ... +${remainingCount}`;
        }
    }

    // Attach the change event to all initial checkboxes in ALL FILTERS
    const allCheckboxes = allFiltersContainer.querySelectorAll('input[type="checkbox"]');
    allCheckboxes.forEach((checkbox) => {
        checkbox.addEventListener('change', handleCB);
    });

    // Prevent dropdown from closing when clicking inside the dropdown menu
    dropdownMenu.addEventListener('click', function(event) {
        event.stopPropagation(); // Prevent the dropdown from closing
    });

    // Close the dropdown when clicking outside
    document.addEventListener('click', function(event) {
        if (!dpBtn.contains(event.target) && !dropdownMenu.contains(event.target)) {
            // Close the dropdown if the click is outside the dropdown menu and button
            const bootstrapDropdown = bootstrap.Dropdown.getInstance(dpBtn); // Get the Bootstrap dropdown instance
            if (bootstrapDropdown) {
                bootstrapDropdown.hide();
            }
        }
    });
});

  document.querySelectorAll('.multi-dropdown').forEach(function (dropdown) {
      const dpBtn = dropdown.querySelector('.dropdown-toggle');
      const allFiltersContainer = dropdown.querySelector('.all-filters');
      const selectedFiltersContainer = dropdown.querySelector('.selected-filters');
      const dropdownMenu = dropdown.querySelector('.dropdown-menu');

      // Prevent dropdown from closing when clicking inside the dropdown menu
      dropdownMenu.addEventListener('click', function (event) {
          event.stopPropagation();
      });

      // Function to insert a checkbox back into its original position in the ALL FILTERS section
      function insertBackIntoPosition(filterValue, index) {
          const listItem = document.createElement('li');
          listItem.innerHTML = `
              <label class="justify-content-between">
                  <span class="d-flex align-items-center gap-2">
                      <img src="assets/images/mark.png" alt="">
                      ${filterValue}
                      <img src="assets/images/fist_iconn.png" alt="" class="me-2">
                  </span>
                  <input type="checkbox" class="filter" value="${filterValue}" data-index="${index}">
              </label>`;

          const allFilters = Array.from(allFiltersContainer.querySelectorAll('li'));
          const currentIndexes = allFilters.map(item => parseInt(item.querySelector('input').getAttribute('data-index'), 10));

          // Find the correct position based on index
          const insertPosition = currentIndexes.findIndex(i => i > index);
          if (insertPosition === -1) {
              allFiltersContainer.appendChild(listItem);
          } else {
              allFiltersContainer.insertBefore(listItem, allFilters[insertPosition]);
          }

          // Add the event listener for the newly added checkbox
          listItem.querySelector('input').addEventListener('change', handleCB);
      }

      function handleCB(event) {
          const checkbox = event.target;
          const filterValue = checkbox.value;
          const originalIndex = checkbox.getAttribute('data-index');

          if (checkbox.checked) {
              // Move the checkbox to the selected filters section
              const listItem = document.createElement('li');
              listItem.innerHTML = `
                  <label class="justify-content-between">
                      <span class="d-flex align-items-center gap-2">
                          <img src="assets/images/mark.png" alt="">
                          ${filterValue}
                          <img src="assets/images/fist_iconn.png" alt="" class="me-2">
                      </span>
                      <input type="checkbox" class="filter" value="${filterValue}" checked data-index="${originalIndex}">
                  </label>`;
              selectedFiltersContainer.appendChild(listItem);

              // Remove the original checkbox from the ALL FILTERS section
              checkbox.closest('li').remove();

              // Add the change event to the new checkbox
              listItem.querySelector('input').addEventListener('change', handleCB);
          } else {
              // Move the checkbox back to its original position in ALL FILTERS section when unchecked
              checkbox.closest('li').remove();
              insertBackIntoPosition(filterValue, originalIndex);
          }

          // Update the dropdown button text
          updateButtonText();
      }

      function updateButtonText() {
          const selectedCheckboxes = selectedFiltersContainer.querySelectorAll('input[type="checkbox"]:checked');
          const selectedValues = Array.from(selectedCheckboxes).map(cb => cb.value);

          if (selectedValues.length === 0) {
              dpBtn.innerText = 'Select';
          } else if (selectedValues.length <= 3) {
              dpBtn.innerText = selectedValues.join(', ');
          } else {
              const firstTwo = selectedValues.slice(0, 2).join(', ');
              const remainingCount = selectedValues.length - 2;
              dpBtn.innerText = `${firstTwo}, ... +${remainingCount}`;
          }
      }

      // Attach the change event to all initial checkboxes in ALL FILTERS
      const allCheckboxes = allFiltersContainer.querySelectorAll('input[type="checkbox"]');
      allCheckboxes.forEach((checkbox, index) => {
          // Set the correct data-index for each initial checkbox
          checkbox.setAttribute('data-index', index);
          checkbox.addEventListener('change', handleCB);
      });
  });
  


//   date filter
    jQuery(document).ready(function () {
        const dropdowns = jQuery('.dropdown_date');
        
        dropdowns.each(function () {
            // alert('hello');
            const dropdownButton = jQuery(this).find('.btn.dropdown-toggle');
            const options = jQuery(this).find('.select-option');
            const datePickers = jQuery(this).find('.datepicker_filter');
            let startDate = '';
            let endDate = '';

            // Function to update the dropdown button text
            function updateDropdownText(appendText, isDateOnly = false) {
                const defaultText = dropdownButton.attr('data-default-text') || dropdownButton.text().split(':')[0].trim(); // Use data attribute or fallback to the initial button text before any updates
            
                // If only a date needs to be shown (without labels like "Start Date" or "End Date")
                if (isDateOnly) {
                    dropdownButton.text(`${defaultText}: ${appendText}`);
                } else {
                    alert(defaultText);
                    // Append selected value to default text for predefined options (like "Today", "Next 7 days")
                    if (!dropdownButton.text().includes(appendText)) {
                        dropdownButton.text(`${defaultText}: ${appendText}`);
                    }
                }
            }

            // Attach click event to all predefined options like "Today" and "Next 7 days"
            options.on('click', function () {
                const selectedValue = jQuery(this).attr('data-value');
                updateDropdownText(selectedValue);
            });
        });
    });



// show hide filter on click
jQuery(document).ready(function () {
    // Function to show the filter div when a dropdown item is clicked
    function showFilter(itemId, filterId) {
        jQuery(itemId).on('click', function (e) {
            e.preventDefault();
            // Show the relevant filter
            jQuery(filterId).css('display', 'flex'); // Use display flex instead of display block
        });
    }

    // Call showFilter for each dropdown item and filter div
    showFilter('#priority_item', '#priority_filter');
    showFilter('#assigned_item', '#assigned_filter');
    showFilter('#creator_item', '#creator_filter');
    showFilter('#due_date_item', '#due_date_filter');
    showFilter('#updated_item', '#updated_filter');
    showFilter('#date_created_item', '#date_created_filter');

    // Remove the filter when the close button (x) is clicked
    jQuery('.remove_filter').on('click', function () {
        const filterWrapper = jQuery(this).closest('.filter_wrapper');
        const filterId = filterWrapper.attr('id');

        // console.log('Removing filter:', filterId);

        // Hide the filter div
        filterWrapper.css('display', 'none');

        // Reset form fields or checkboxes related to the filter
       
    });


    jQuery(".datepicker_filter").datepicker({
        dateFormat: 'dd/mm/yy',
        onSelect: function (dateText) {
            let parentId = jQuery(this).attr('parent-id');
            let dateType = jQuery(this).attr('date-type');
            dateType = parseInt(dateType);
            if(dateType){
                jQuery("#"+parentId).text(jQuery("#"+parentId).text()+' - '+jQuery(this).val());
            }else{
                jQuery("#"+parentId).text("Due Date: "+jQuery(this).val());
            }
        }
    });
});





