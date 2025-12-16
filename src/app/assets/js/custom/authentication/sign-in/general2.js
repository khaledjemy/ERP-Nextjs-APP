"use strict";
var KTSigninGeneral = function () {
  var form;
  var submitButton;
  var validator;
  var handleValidation = function (e) {
    validator = FormValidation.formValidation(
      form,
      {
        fields: {
          'ClientCode':{
            validators: {
              notEmpty: {
                message: 'Account number is required!'
              }
            }
          },
          'Username': {
            validators: {
              notEmpty: {
                message: 'Username is required!'
              }
            }
          },
          'Password': {
            validators: {
              notEmpty: {
                message: 'The password is required!'
              }
            }
          }
        },
        plugins: {
          trigger: new FormValidation.plugins.Trigger(),
          bootstrap: new FormValidation.plugins.Bootstrap5({
            rowSelector: '.fv-row',
            eleInvalidClass: '',  // comment to enable invalid state icons
            eleValidClass: '' // comment to enable valid state icons
          })
        }
      }
    );
  }
  function getCookie(name) {
    var clientCode = localStorage.getItem(name);

    let cookieArr = document.cookie.split("; ");
    for (let i = 0; i < cookieArr.length; i++) {
      let cookiePair = cookieArr[i].split("=");
      if (cookiePair[0] === name) {
        return cookiePair[1]||clientCode;
      }
    }
    return null ||clientCode;
        // return ;

  }
  var handleSubmitDemo = function (e) {
    submitButton.addEventListener('click', function (e) {
      e.preventDefault();

      validator.validate().then(function (status) {
        if (status == 'Valid') {
          submitButton.setAttribute('data-kt-indicator', 'on');
          submitButton.disabled = true;

          setTimeout(function () {
            submitButton.removeAttribute('data-kt-indicator');
            submitButton.disabled = false;
            var clientcode = getCookie("ClientCode");
            var username = $('#Username').val();
            var password = $('#Password').val();
            
            $.post("Login", { ClientCode:clientcode, Username:username, Password:password})
            .done(function(data){
              console.log(JSON.stringify( data));
              if(data=="ok"){
                // Swal.fire({
                //   text: "Login credential validated. Welcome!",
                //   icon: "success",
                //   buttonsStyling: false,
                //   confirmButtonText: "Go to home!",
                //   customClass: {
                //     confirmButton: "btn btn-primary"
                //   }
                // }).then(function (result) {
                //   if (result.isConfirmed) {
                //     var redirectUrl = form.getAttribute('data-kt-redirect-url');
                //     if (redirectUrl) {
                //       location.href = redirectUrl;
                //     }
                //   }
                // });
                var redirectUrl = form.getAttribute('data-kt-redirect-url');
                    if (redirectUrl) {
                      location.href = redirectUrl;
                    }
              }else{
                Swal.fire({
                  text: "Invalid login credential! Please check your input!",
                  icon: "error",
                  buttonsStyling: false,
                  confirmButtonText: "Ok. Got it!",
                  customClass: {
                    confirmButton: "btn btn-primary"
                  }
                })
              }
            })
            }, 1500);
        } else {
          Swal.fire({
            text: "Sorry, looks like there are some errors detected, please try again.",
            icon: "error",
            buttonsStyling: false,
            confirmButtonText: "Ok, got it!",
            customClass: {
              confirmButton: "btn btn-primary"
            }
          });
        }
      });
    });
  }

  var isValidUrl = function(url) {
    try {
      new URL(url);
      return true;
    } catch (e) {
      return false;
    }
  }

  return {
    init: function () {
      form = document.querySelector('#kt_sign_in_form');
      submitButton = document.querySelector('#kt_sign_in_submit');
      handleValidation();
      handleSubmitDemo(); 
    }
  };
}();

KTUtil.onDOMContentLoaded(function () {
  KTSigninGeneral.init();
});
