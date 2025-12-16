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
                message: 'Account number is required'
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
  function setCookie(name, value, days, path = "/", domain = null, secure = false, sameSite = "Lax") {
    localStorage.setItem('ClientCode', value);
    let expires = "";    
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
      expires = "; expires=" + date.toUTCString();
    }     
    let cookieString = `${name}=${value || ""}${expires}; path=${path}`;    
    if (domain) {
      cookieString += `; domain=${domain}`;
    }     
    if (secure) {
      cookieString += "; secure";
    }    
    cookieString += `; SameSite=${sameSite}`;
    document.cookie = cookieString;
  }
  var handleSubmitDemo = function (e) {
    submitButton.addEventListener('click', function (e) {
      e.preventDefault();

      validator.validate().then(function (status) {
        if (status == 'Valid') {
          submitButton.setAttribute('data-kt-indicator', 'on');
          submitButton.disabled = true;

          // setTimeout(function () {
          //   submitButton.removeAttribute('data-kt-indicator');
          //   submitButton.disabled = false;

          //   Swal.fire({
          //     text: "Account code validated. Please log in!",
          //     icon: "success",
          //     buttonsStyling: false,
          //     confirmButtonText: "Ok, got it!",
          //     customClass: {
          //       confirmButton: "btn btn-primary"
          //     }
          //   }).then(function (result) {
          //     if (result.isConfirmed) {
          //       setCookie("ClientCode", $('#ClientCode').val(),365);
          //       var redirectUrl = form.getAttribute('data-kt-redirect-url');
          //       if (redirectUrl) {
          //         location.href = redirectUrl;
          //       }
          //     }
          //   });
          //   }, 2000);

          if (status == 'Valid') {
            setCookie("ClientCode", $('#ClientCode').val(),365);
            localStorage.setItem("ClientCode", $('#ClientCode').val());
          
            var redirectUrl = form.getAttribute('data-kt-redirect-url');
            if (redirectUrl) {
              location.href = redirectUrl;
            }
          }
        } else {
          // Swal.fire({
          //   text: "Sorry, looks like there are some errors detected, please try again.",
          //   icon: "error",
          //   buttonsStyling: false,
          //   confirmButtonText: "Ok, got it!",
          //   customClass: {
          //     confirmButton: "btn btn-primary"
          //   }
          // });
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
