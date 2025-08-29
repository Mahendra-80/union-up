// show hide filter on click
jQuery(document).ready(function () {
    function showFilter(itemId, filterId) {
        jQuery(itemId).on('click', function (e) {
            jQuery(filterId).css('display', 'flex');
        });
    }
    showFilter('#priority_item', '#priority_filter');
    showFilter('#assigned_item', '#assigned_filter');
    showFilter('#creator_item', '#creator_filter');
    showFilter('#due_date_item', '#due_date_filter');
    showFilter('#updated_item', '#updated_filter');
    showFilter('#date_created_item', '#date_created_filter');
    jQuery('.remove_filter').on('click', function () {
        const filterWrapper = jQuery(this).closest('.filter_wrapper');
        const filterId = filterWrapper.attr('id');
        filterWrapper.css('display', 'none');
    });

    // DatePicker js
    jQuery(".datepicker_filter").datepicker({
        dateFormat: 'dd/mm/yy',
        onSelect: function (dateText) {
            let parentId = jQuery(this).attr('parent-id');
            let dateType = jQuery(this).attr('date-type');
            let parentName = jQuery(this).attr('parent-name');

            dateType = parseInt(dateType);
            // alert(parentId)
            if (dateType) {
                jQuery("#" + parentId).text(jQuery("#" + parentId).text() + ' - ' + jQuery(this).val());
            } else {
                jQuery("#" + parentId).text(parentName + ' : ' + jQuery(this).val());
            }
        }
    });

    // Checkbox js
    jQuery(".updateCheckBox").click(function () {
        let checkBoxValue = jQuery(this).attr('data-value');
        let parentId = jQuery(this).attr('parent-id');
        let parentName = jQuery(this).attr('parent-name');
        if (this.checked) {
            jQuery("#" + parentId).text(parentName + ' : ' + jQuery(this).val());
            jQuery(".updateCheckBox").not(this).each(function () {
                this.checked = false;
            });
        } 
        else {
            jQuery("#" + parentId).text(parentName);
        }
    });
    
    // Priority js
    jQuery(".prioritycheck").click(function () {
        let $this = jQuery(this);
        let parentId = $this.attr('parent-id');
        let currentText = jQuery("#" + parentId).text();
        let $li = $this.closest("li");
        // Initialize ischecked here
        let ischecked = $this.is(':checked');

        if (ischecked) {
            jQuery("#" + parentId).text(currentText ? currentText + ", " + $this.val() : $this.val());
            $li.appendTo(jQuery(".priority_selected"));
        } else {
            let newText = currentText.replace($this.val() + ", ", "").replace($this.val(), "");
            jQuery("#" + parentId).text(newText.replace(/, $/, ""));
            $li.appendTo(jQuery(".priority_notSelected"));
        }

        let filterText = jQuery(".priority_selected").find("input:checked").map(function () {
            return this.value;
        }).get().join(", ");
        jQuery("#priotiryCheckBox").text(filterText ? `Priority (${filterText})` : "Priority");
    });
    // Assigned and Creator js
    jQuery(".assignedcheck, .creatorcheck, .statuscheck").click(function () {
    let $this = jQuery(this);
        let parentId = $this.attr('parent-id');
        let parentName = $this.attr('parent-name');
        let $li = $this.closest("li");
        let isChecked = $this.is(":checked"); 
        alert(parentName + "84")
        if (isChecked) {
            $li.appendTo(jQuery("." + parentName.toLowerCase() + "Selected"));
        } else {
            $li.appendTo(jQuery("." + parentName.toLowerCase() + "NotSelected"));
        }
        let selectedFilters = jQuery("." + parentName.toLowerCase() + "Selected").find("input:checked").map(function () {
            return this.value;
        }).get();
        let filterText;
        if (selectedFilters.length > 2) {
            filterText = `${selectedFilters[0]}, ${selectedFilters[1]} +${selectedFilters.length - 2}`;
        } else {
            filterText = selectedFilters.join(", ");
        }
        jQuery("#" + parentId).text(filterText ? `${parentName} (${filterText})` : parentName);
    });
    
    jQuery(document).on('click', function (event) {
        if (jQuery(event.target).closest(".dropdown-menu").length === 0) {
        }
    });

    jQuery(".dropdown-menu").on('click', function (event) {
        event.stopPropagation();
    });
    jQuery(".reset_form").on("click", function () {
        jQuery(".form_reset")[0].reset();
        jQuery(".form_reset")[1].reset();
        jQuery(".form_reset")[2].reset();
        jQuery(".form_reset")[3].reset();
        jQuery(".form_reset")[4].reset();
        jQuery(".form_reset")[5].reset();
        jQuery(".form_reset")[6].reset();
        alert("text");
      });
});
