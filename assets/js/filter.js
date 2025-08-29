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
  showFilter('#manage_author', '#headsup_manage_auther_filter');
  showFilter('#manage_status', '#headsup_manage_status_filter');
  showFilter('#manage_published', '#headsup_manage_published_filter');
  showFilter('#archive_priority_item', '#archive_priority_filter');
  showFilter('#archive_assigned_item', '#archive_assigned_filter');
  showFilter('#archive_creator_item', '#archive_creator_filter');
  showFilter('#archive_due_date_item', '#archive_due_date_filter');
  showFilter('#archive_updated_item', '#archive_updated_filter');
  showFilter('#archive_date_created_item', '#archive_date_created_filter');
  showFilter('#issue_creator_item', '#issue_creator_filter');
  showFilter('#issue_archive_creator_item', '#issue_archive_creator_filter');
  jQuery('.remove_filter,.remove_filter_archive').on('click', function () {
      const filterWrapper = jQuery(this).closest('.filter_wrapper');
      const filterId = filterWrapper.attr('id');
      filterWrapper.css('display', 'none');
  });

  // DatePicker js
  jQuery(".datepicker_filter").datepicker({
      dateFormat: 'dd/mm/yy',
      onSelect: function (dateText) {
          // $(".datepicker_create_before").val('');

          let parentId = jQuery(this).attr('parent-id');
          let dateType = jQuery(this).attr('date-type');
          let parentName = jQuery(this).attr('parent-name');
          let formName = jQuery(this).attr('form-name');

          dateType = parseInt(dateType);
          // alert(parentId)
          if (dateType) {
              jQuery("#" + parentId).text(jQuery("#" + parentId).text() + ' - ' + jQuery(this).val());
          } else {
              jQuery("#" + parentId).text(parentName + ' : ' + jQuery(this).val());
          }
          jQuery("#"+formName)[0].reset();
          jQuery(this).val(dateText);
      }
      
  })
  jQuery(".custom_date").datepicker({
    dateFormat: 'dd/mm/yy',
    onSelect: function (dateText) {
        // $(".datepicker_create_before").val('');
        // jQuery("#task_due_date_form")[0].reset();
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
    
})
  .on( "change", function() {
      // to.datepicker( "option", "minDate", getDate( this ) );
      // console.log('Hello one');

  });
  // function getDate( element ) {
  //   alert('Hello');
  //   // var date;
  //   // try {
  //   //   date = $.datepicker.parseDate( dateFormat, element.value );
  //   // } catch( error ) {
  //   //   date = null;
  //   // }

  //   // return date;
  // }

  // Checkbox js
  jQuery(".updateCheckBox").click(function () {
      let checkBoxValue = jQuery(this).attr('data-value');
      let parentId = jQuery(this).attr('parent-id');
      let parentName = jQuery(this).attr('parent-name');
      let formName = jQuery(this).attr('form-name');
      if (this.checked) {
          jQuery("#" + parentId).text(parentName + ' : ' + jQuery(this).val());
          jQuery(".updateCheckBox").not(this).each(function () {
              this.checked = false;
          });
      } 
      else {
          jQuery("#" + parentId).text(parentName);
      }
      jQuery("#"+formName)[0].reset();
          // jQuery(this).val(dateText);
      jQuery(this).prop('checked',true);

  });
  

  // Assigned and Creator js
  jQuery(document).on('change', '.categorycheck,.assignedcheck,.statuscheck,.prioritycheck,.manageAuthor,.prioritycheck_archive,.statuscheck_archive,.categorycheck_archive,.assignedcheck_archive,.creatorcheck,.creatorcheck_archive', function () {
    let $this = jQuery(this);
    let parentId = $this.attr('parent-id');
    let parentName = $this.attr('parent-name');

    let $li = $this.closest("li");
    let isChecked = $this.is(":checked"); 

    if (isChecked) {
        $li.appendTo(jQuery("." + parentName.toLowerCase() + "Selected"));
    } else {
        $li.appendTo(jQuery("." + parentName.toLowerCase() + "NotSelected"));
    }

    let selectedFilters = jQuery("." + parentName.toLowerCase() + "Selected").find("input:checked").map(function () {
        return this.value;
    }).get();

    let filterText;
    let checkBoxed = "";

    if (selectedFilters.length === 0) {
        checkBoxed = "No Selected";
    } else if (selectedFilters.length > 2) {
        filterText = `${selectedFilters[0]}, ${selectedFilters[1]} +${selectedFilters.length - 2}`;
        checkBoxed = "Selected";
    } else {
        filterText = selectedFilters.join(", ");
        checkBoxed = "Selected";
    }

    // Update the button text (optional, as per original logic)
    jQuery("#" + parentId).text(filterText ? `${parentName} (${filterText})` : parentName);

    // ✅ Update only the related checkBoxSelected text in the same dropdown
    let dropdownMenu = $this.closest('.dropdown-menu');
    console.log(dropdownMenu);
    dropdownMenu.find(".checkBoxSelected").text(checkBoxed);
});



  jQuery(document).on('click', function (event) {
      if (jQuery(event.target).closest(".dropdown-menu").length === 0) {
      }
  });

  jQuery(".dropdown-menu,.ui-datepicker").on('click', function (event) {
      event.stopPropagation();
  });


  //   close dropdown on submit button click

  jQuery(".close_dropdown").on("click", function () {
      // Find the dropdown menu related to this button and remove the 'show' class
      jQuery(this).closest('.dropdown').find('.dropdown-menu').removeClass('show');
  });
 
  jQuery(function() {
    var dateFormat = "dd/mm/yy", // Updated date format
      from = jQuery("#issue_created_from")
        .datepicker({
          dateFormat: dateFormat, // Set the date format
          changeMonth: true,
          numberOfMonths: 1
        })
        .on("change", function() {
          to.datepicker("option", "minDate", getDate(this));
          console.log(to.datepicker("option", "minDate", getDate(this)));
        }),
      to = jQuery("#issue_created_to").datepicker({
        dateFormat: dateFormat, // Set the date format
        changeMonth: true,
        numberOfMonths: 1
      })
      .on("change", function() {
        from.datepicker("option", "maxDate", getDate(this));
        console.log(from.datepicker("option", "maxDate", getDate(this)));
      });
  
    function getDate(element) {
      var date;
      try {
        date = $.datepicker.parseDate(dateFormat, element.value);
      } catch (error) {
        date = null;
      }
      return date;
    }
  });
  
  jQuery( function() {
    var dateFormat = "dd/mm/yy",
      from = jQuery( "#issue_updated_from" )
        .datepicker({
          defaultDate: "+1w",
          changeMonth: true,
          numberOfMonths: 1
        })
        .on( "change", function() {
          to.datepicker( "option", "minDate", getDate( this ) );
        }),
      to = jQuery( "#issue_updated_to" ).datepicker({
        defaultDate: "+1w",
        changeMonth: true,
        numberOfMonths: 1
      })
      .on( "change", function() {
        from.datepicker( "option", "maxDate", getDate( this ) );
      });
 
    function getDate( element ) {
      var date;
      try {
        date = $.datepicker.parseDate( dateFormat, element.value );
      } catch( error ) {
        date = null;
      }
 
      return date;
    }
  } );
  jQuery( function() {
    var dateFormat = "mm/dd/yy",
      from = jQuery( "#from3" )
        .datepicker({
          defaultDate: "+1w",
          changeMonth: true,
          numberOfMonths: 3
        })
        .on( "change", function() {
          to.datepicker( "option", "minDate", getDate( this ) );
        }),
      to = jQuery( "#to3" ).datepicker({
        defaultDate: "+1w",
        changeMonth: true,
        numberOfMonths: 1
      })
      .on( "change", function() {
        from.datepicker( "option", "maxDate", getDate( this ) );
      });
 
  function getDate( element ) {
      var date;
      try {
        date = $.datepicker.parseDate( dateFormat, element.value );
      } catch( error ) {
        date = null;
      }   
      return date;
    }
  });
  


// jQuery(document).on("#filter-form-submit","click",function (event) {
//     event.preventDefault();
//   alert('Jai Hind');

// });
// jQuery('#task_due_date_form').submit(function (evt) {
//     evt.preventDefault();
//     alert('hello');
//     // window.history.back();
// });

//   jQuery(document).on('submit', 'form', function(e){
//     e.preventDefault();
//       alert('hello');
//     //your code goes here
//     //100% works
//     return false;
// });

// function validateMyForm(event){
//   event.preventDefault();
//   alert("Jai Hind");
//   return false;
// }

// filter-form-submit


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
