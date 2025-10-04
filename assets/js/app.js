/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (function() { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/assets/js/accord.js":
/*!*********************************!*\
  !*** ./src/assets/js/accord.js ***!
  \*********************************/
/***/ (function() {

eval("{ const columns = document.querySelectorAll('.column');\n    const innerElements = document.querySelectorAll('.inner-element');\n\n    columns.forEach(click => {\n        click.addEventListener('click', event => {\n            // Iterate over all columns\n            columns.forEach(column => {\n                if (column === click) {\n                    // Set the clicked column width to 100%\n                    column.classList.add('expanded');\n                } else {\n                    // Shrink the width of other columns\n                    column.classList.remove('expanded');\n                }\n            });\n\n            // Iterate over all inner elements\n            innerElements.forEach(innerElement => {\n                // Add the active class to the inner element of the clicked column\n                if (innerElement.parentElement === click) {\n                   \n                    let accordHeader = innerElement.parentElement.children[0];\n                    // console.log(accordHeader);\n                    let ifa = accordHeader.querySelectorAll('.fa-solid');\n                    // console.log(ifa);\n                    ifa.forEach((item) => {\n                        item.classList.remove('fa-plus');\n                        item.classList.add('fa-minus');\n                    })\n                    \n                    innerElement.classList.add('active');\n                } else {\n                    innerElement.classList.remove('active');\n                    let accordHeader = innerElement.parentElement.children[0];\n                    // console.log(accordHeader);\n                    let ifa = accordHeader.querySelectorAll('.fa-solid');\n                    // console.log(ifa);\n                    ifa.forEach((item) => {\n                        item.classList.remove('fa-minus');\n                        item.classList.add('fa-plus');\n                    })\n                }\n            });\n        });\n    });\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/accord.js?\n}");

/***/ }),

/***/ "./src/assets/js/app.js":
/*!******************************!*\
  !*** ./src/assets/js/app.js ***!
  \******************************/
/***/ (function() {

eval("{console.log('file 1');\r\n\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/app.js?\n}");

/***/ }),

/***/ "./src/assets/js/burger.js":
/*!*********************************!*\
  !*** ./src/assets/js/burger.js ***!
  \*********************************/
/***/ (function() {

eval("{\nvar navToggle = document.getElementById('navToggle');\nvar navIcon = document.getElementById('navicon');\n\nfunction menuToggle() {\n    var nav = document.getElementById('header');\n    \n    \n    //var navToggleIcon = navToggle.querySelector('.child1')\n    nav.classList.toggle('active');\n    navIcon.classList.toggle('fa-xmark');\n    navIcon.classList.toggle('fa-bars');\n//    if(navIcon.classList.consists('fa-bars')) {\n//         navIcon.classList.remove('fa-bars');\n//         navIcon.classList.add('fa-xmark');\n//    } else{\n//         navIcon.classList.add('fa-bars');\n//         navIcon.classList.remove('fa-xmark');\n//    }\n }\n\n\nnavToggle.onclick = function(event) {\n    event.preventDefault();\n    menuToggle();\n};\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/burger.js?\n}");

/***/ }),

/***/ "./src/assets/js/file2.js":
/*!********************************!*\
  !*** ./src/assets/js/file2.js ***!
  \********************************/
/***/ (function() {

eval("{console.log('file 2');\r\n\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/file2.js?\n}");

/***/ }),

/***/ "./src/assets/js/modal.js":
/*!********************************!*\
  !*** ./src/assets/js/modal.js ***!
  \********************************/
/***/ (function() {

eval("{window.addEventListener('DOMContentLoaded', function() {\n    //console.log('Hello click Modal');\n    /*==================== POPUP SUBMIT====================*/\n    var modalClick = document.querySelectorAll('[data-modal]');\n    var modalInner = document.getElementById('modal-inner');\n    var modalClickAfterFillForm = document.getElementById('modalClickAfterFillForm');\n    var modalForm = document.getElementById('modalForm');\n    var modalHeader = document.getElementById('modalHeader');\n    var modalThanks = document.getElementById('modalThanks');\n\n    let myFormName = document.getElementById('myform_name');\n    let myFormPhone = document.getElementById('myform_phone');\n    let phoneError = document.getElementById('phone_error');\n    \n     //var modal;\n\n\n\n\n    modalClick.forEach(b => b.addEventListener('click', (event) => {\n        event.preventDefault();\n     //  console.log('click');\n         var modalText = b.dataset.modal;\n    //     console.log(modalText);\n         var modal = document.querySelector(modalText);\n       // console.log(modal);\n        if (modal !== null) {\n            modal.classList.add('show-popup');\n        }\n     \n    }))\n\n    //console.log(modal)\n     var btnCloseModal = document.getElementById('modal-close')\n     var moddd = btnCloseModal.closest('.modal');\n   // console.log(moddd);\n\n    function CloseModal(){ \n        moddd.classList.remove('show-popup');\n        modalForm.classList.remove('hidden');\n\n        modalHeader.classList.remove('hidden');\n        modalThanks.classList.add('hidden');\n\n       // location.reload();\n    }\n\n\n    btnCloseModal.addEventListener('click', ()=> {\n        CloseModal();\n       // console.log(modal)\n       \n    })\n\n    moddd.addEventListener('click', () => {\n        CloseModal();\n    })\n\n    modalInner.addEventListener('click', (event) => {\n       // console.log('click inner');\n        event.stopPropagation();\n    })\n\n\n    modalClickAfterFillForm.onclick = function(event) {\n        event.preventDefault();\n        \n        \n        if (myFormPhone.value == '' || myFormPhone.value == myFormPhone.defaultValue) {\n        // value is empty or is default value\n        phoneError.classList.remove('hidden');\n        } else {\n            if(!phoneError.classList.contains('hidden')){\n              phoneError.classList.add('hidden');  \n        }\n        // console.log(document.getElementById('confirmCheckBox'));\n        let confirmCheckBox = document.getElementById('confirmCheckBox');\n        if(confirmCheckBox.checked==true) {\n      \n            myFormName.value=''; \n            myFormPhone.value=''; \n            modalForm.classList.add('hidden');\n            modalHeader.classList.add('hidden');\n            modalThanks.classList.remove('hidden');\n    } \n            \n            \n        }\n\n    };\n\nvar searchBtn = document.querySelector('#searchbtn'),\n    boody = document.querySelector('body'),\n    searchForm = document.querySelector('#searcform');\nsearchBtn.onclick = function() {\n    console.log(searchBtn);\n        searchForm.classList.toggle('opened');\n        boody.classList.toggle('no-scroll');\n    }\n\n})\n\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/modal.js?\n}");

/***/ }),

/***/ "./src/assets/js/searcbtn.js":
/*!***********************************!*\
  !*** ./src/assets/js/searcbtn.js ***!
  \***********************************/
/***/ (function() {

eval("{// var searchBtn = document.querySelector('#searchbtn'),\n//     boody = document.querySelector('body'),\n//     searchForm = document.querySelector('#searcform');\n// searchBtn.onclick = function() {\n//     console.log(searchBtn);\n//         searchForm.classList.toggle('opened');\n//         boody.classList.toggle('no-scroll');\n//     }\n\ndocument.addEventListener('DOMContentLoaded', function() {\n    const searchButton = document.getElementById('searchbtn');\n    const closeButton = document.getElementById('closePopup');\n    const popup = document.getElementById('menupopup');\n    const blackbg = document.getElementById('blackbg');\n    const boody = document.querySelector('body');\n   // const inputsearch = document.getElementById('inputsearch');\n\n     function CloseSearchModal(){\n        popup.classList.remove('active');\n        blackbg.classList.remove('active');\n        boody.classList.remove('no-scroll');\n        document.getElementById('inputsearch').value=\"\";\n     }\n\n    searchButton.addEventListener('click', function() {\n        popup.classList.add('active');\n        blackbg.classList.add('active');\n        boody.classList.add('no-scroll');\n    });\n\n    closeButton.addEventListener('click', function() {\n       CloseSearchModal();\n    });\n\n    blackbg.addEventListener('click', function() {\n    CloseSearchModal();\n});\n\n    document.addEventListener('click', function(event) {\n        if (!popup.contains(event.target) && event.target !== openButton) {\n            popup.classList.remove('active');\n        }\n    });\n});\n\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/searcbtn.js?\n}");

/***/ }),

/***/ "./src/assets/js/validation.js":
/*!*************************************!*\
  !*** ./src/assets/js/validation.js ***!
  \*************************************/
/***/ (function() {

eval("{// function validatePhoneNumber(input_str) {\n//     var re = /^[\\+]?[(]?[0-9]{3}[)]?[-\\s\\.]?[0-9]{3}[-\\s\\.]?[0-9]{4,6}$/im;\n\n//     return re.test(input_str);\n// }\n\n// function validateForm(event) {\n//     var phone = document.getElementById('myform_phone').value;\n//     if (!validatePhoneNumber(phone)) {\n//         document.getElementById('phone_error').classList.remove('hidden');\n//     } else {\n//         document.getElementById('phone_error').classList.add('hidden');\n        \n//     }\n//     event.preventDefault();\n// }\n\n// document.getElementById('myform').addEventListener('submit', validateForm);\n\n//# sourceURL=webpack://brainscloud/./src/assets/js/validation.js?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	__webpack_modules__["./src/assets/js/accord.js"]();
/******/ 	__webpack_modules__["./src/assets/js/app.js"]();
/******/ 	__webpack_modules__["./src/assets/js/burger.js"]();
/******/ 	__webpack_modules__["./src/assets/js/file2.js"]();
/******/ 	__webpack_modules__["./src/assets/js/modal.js"]();
/******/ 	__webpack_modules__["./src/assets/js/searcbtn.js"]();
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/assets/js/validation.js"]();
/******/ 	
/******/ })()
;