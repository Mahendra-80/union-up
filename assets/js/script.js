
// multi selection
$(document).ready(function() {
    $('.multiselect-dropdown .dropdown-header').on('click', function() {
      var $dropdownList = $(this).next('.dropdown-list');
      $dropdownList.toggleClass('show');
    });

    $('.multiselect-dropdown .dropdown-list').on('click', 'input[type="checkbox"]', function(e) {
      e.stopPropagation(); // Prevent dropdown from closing on checkbox click
      var $dropdown = $(this).closest('.multiselect-dropdown');
      var checkedCount = $dropdown.find('input[type="checkbox"]:checked').length;
      $dropdown.find('.counter').text(`(${checkedCount})`);
    });

    // Close dropdown when clicking outside
    $(document).on('click', function(e) {
      if (!$(e.target).closest('.multiselect-dropdown').length) {
        $('.dropdown-list').removeClass('show');
      }
    });
  });



$(document).ready(function() {
  let counter = 1;

  $('#addmore').on('click', function() {
      const reqInputDiv = $('#dynamicForm');
      const newDiv = $('<div class="row gx-3 mt-3 gy-3"></div>');
      newDiv.html(`
          <div class="col-md-3">
              <input type="email" class="form-control" placeholder="Email">
          </div>
          <div class="col-md-3">
              <input type="text" class="form-control" placeholder="First Name">
          </div>
          <div class="col-md-3">
              <input type="text" class="form-control" placeholder="Last Name">
          </div>
          <div class="col-md-3">
              <div class="d-flex justify-content-between align-items-center pe-5">
                  <div class="d-flex align-items-center gap-xl-4 gap-3 admin_access radio-group">
                      <label class="custom-radio">
                          <input type="radio" name="option${counter}" value="11">
                          <span class="radio-button"></span>
                          Yes
                      </label>
                      <label class="custom-radio">
                          <input type="radio" name="option${counter}" value="22">
                          <span class="radio-button"></span>
                          No
                      </label>
                  </div>
                  <div class="removebtn">
                      <button class="inputRemove"><i class="fa-solid fa-x"></i></button>
                  </div>
              </div>
          </div>
      `);
      reqInputDiv.append(newDiv);
      counter++;
  });

  $(document.body).on('click', '.inputRemove', function() {
      $(this).closest('.row').remove();
  });
});



// add another Representative
$(document).ready(function() {
  let counter = 1;

  $('#addRepresentative').on('click', function() {
      const reqInputDiv = $('#dynamicForm2');
      const newDiv = $('<div class="row gx-3 mt-4 my-3"></div>');
      newDiv.html(`
          <div class="col">
                  <div class="wrapper">
                              <button class="form-select toggle-next ellipsis text-start">User Type</button>
                              <div class="checkboxes">
                                <div class="inner-wrap">
                                  <label class="custom-checkbox">
                                    <input type="checkbox" value="new_car" class="ckkBox val" checked="">
                                    <span>Delegate</span>
                                  </label>
                        
                                  <label class="custom-checkbox">
                                    <input type="checkbox" value="used_car" class="ckkBox val" >
                                    <span>Safety Rep  </span>
                                  </label>
                                </div>
                              </div>
                            </div>
          </div>
          <div class="col">
              <input type="text" class="form-control" placeholder="Type here First Name">
          </div>
          <div class="col">
              <input type="text" class="form-control" placeholder="Type here Last Name">
          </div>
          <div class="col">
                         <input type="text" class="form-control" placeholder="Type here Email"> 
                        </div>
          <div class="col">
             <div class="d-flex align-items-center gap-3">
                  <select id="inputState" class="form-select">
                            <option selected="">RG Infotech</option>
                            <option>RG Infotech2</option>
                          </select>
              <div class="removebtn">
                  <button class="inputRemove"><i class="fa-solid fa-x"></i></button>
              </div>
             </div>
          </div>
      `);
      reqInputDiv.append(newDiv);
      counter++;
  });

  $(document.body).on('click', '.inputRemove', function() {
      $(this).closest('.row').remove();
  });
});


// add new card form

$(document).ready(function() {
  let counter = 1;

  $('#add_card').on('click', function() {
      const reqInputDiv = $('#card_form');
      const newDiv = $('<div class="row gy-3 card_wrapper mb-4"></div>');
      newDiv.html(`
          <div class="col-md-4">
              <label for="cardno" class="form-label">Card Number</label>
              <input type="text" class="form-control" id="cardno" placeholder="XXXX XXXX XXXX">
          </div>
          <div class="col-md-4">
              <label for="cardholder" class="form-label">Cardholder Name</label>
              <input type="text" class="form-control" id="cardholder" placeholder="Placeholder Name">
          </div>
          <div class="col-md-4">
              <label for="expiry_date" class="form-label">Expiry Date</label>
              <input type="text" class="form-control" id="expiry_date" placeholder="YY/MM">
          </div>
          <div class="col-md-4">
              <label for="security_code" class="form-label">Security Code</label>
              <input type="text" class="form-control" id="security_code" placeholder="XXX">
          </div>
          <div class="col-md-4">
              <label for="password" class="form-label">Password</label>
              <div class="d-flex align-items-center gap-3">
                  <input type="password" class="form-control" placeholder="XXXX XXXX XXXX">
                  <div class="removebtn">
                      <button class="inputRemove"><i class="fa-solid fa-x"></i></button>
                  </div>
              </div>
          </div>
      `);
      reqInputDiv.append(newDiv);
      counter++;
  });

  $(document.body).on('click', '.inputRemove', function() {
      $(this).closest('.row').remove();
  });
});

$(document).ready(function() {
  const dropZone = $('#drop_zone');
  const fileInput = $('#file_input');
  const fileNameSpan = $('#file_name');

  dropZone.on('dragover', function(e) {
      e.preventDefault();
      dropZone.addClass('hover');
  });

  dropZone.on('dragleave', function() {
      dropZone.removeClass('hover');
  });

  dropZone.on('drop', function(e) {
      e.preventDefault();
      dropZone.removeClass('hover');
      const file = e.originalEvent.dataTransfer.files[0];
      fileNameSpan.text(file.name);
      // Handle the file here
      console.log(file);
  });

  dropZone.on('click', function() {
      fileInput.click();
  });

  fileInput.on('change', function() {
      const file = fileInput.prop('files')[0];
      fileNameSpan.text(file.name);
      // Handle the file here
      console.log(file);
  });
});

// sidebar
$(document).ready(function() {
    $('.menu_btn').on('click', function() {
        const $sidebar = $('.left');
        if ($sidebar.hasClass('show')) {
            $sidebar.removeClass('show');
        } else {
            $sidebar.addClass('show');
        }
    });
  });


// image upload and preview 
let $imageUpload = $('#imageUpload');
let $preview = $('#preview');
let $icon = $('#icon');

$imageUpload.on('change', function() {
  let file = this.files[0];
  let reader = new FileReader();
  reader.onload = function(event) {
    $preview.attr('src', event.target.result);
    $preview.show();
    $icon.hide();
  };
  reader.readAsDataURL(file);
});

function uploadImage() {
  $imageUpload.click();
}

function removeImage() {
  $preview.attr('src', '');
  $preview.hide();
  $icon.show();
}













// 16-07-2024 admin dashboard script
$(function() {
  $(".datepicker").datepicker({
    minDate: 0,
    dateFormat: "dd M yy", // Set short month format
    monthNamesShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    onSelect: function(dateText, inst) {
      // Format the selected date to "dd M yy" (e.g., 16 Sep 2024)
      let date = $(this).datepicker('getDate');
      let day = date.getDate();
      let month = inst.settings.monthNamesShort[date.getMonth()];
      let year = date.getFullYear();

      // Display formatted date in the input
      $(this).val(day + ' ' + month + ' ' + year);
    }
  });
});



// datepicker with time picker
$(function() {
  $(".datetimepicker").datetimepicker({
    minDate: 0,
    controlType: 'select',
    oneLine: true,
    timeFormat: 'hh:mm TT',
      ampm: true
  });
});
$( function() {
  $( ".issuedate" ).datepicker({
    minDate: 0,
    dateFormat: "dd MM yy"
  });
} );

// Add event listeners to all share buttons
document.querySelectorAll('.settings_dropdown .share_button').forEach(button => {
  button.addEventListener('click', function() {
      // Find the closest .settings_dropdown parent element
      const dropdown = this.closest('.settings_dropdown');
      
      // Find the associated .share_block in the dropdown
      const shareBlock = dropdown.nextElementSibling;

      // Toggle the visibility of the associated .share_block
      if (shareBlock && shareBlock.classList.contains('share_block')) {
          if (shareBlock.style.display === 'none' || shareBlock.style.display === '') {
              shareBlock.style.display = 'block';
          } else {
              shareBlock.style.display = 'none';
          }
      }
  });
});



