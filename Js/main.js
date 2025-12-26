const myModal = document.getElementById("myModal");
const myInput = document.getElementById("myInput");

myModal.addEventListener("shown.bs.modal", () => {
  myInput.focus();
});

var fNmaeTag = document.getElementById("fName");
var phoneNumberTag = document.getElementById("phNumber");
var emailTag = document.getElementById("Email");
var AddressTag = document.getElementById("user-address");
var SelectedGroup = document.getElementById("contactGroup");
var notesTage = document.getElementById("contactNotes");
var notesTage = document.getElementById("contactNotes");
var favouriteTag = document.getElementById("contactFavorite");
var EmergencyTag = document.getElementById("contactEmergency");

var popUpData = document.getElementById("PopUPNewData");
var oldPhoneNumber=0
var listOfContact = JSON.parse(localStorage.getItem("listOfContact")) || [];
displayContact();

function addContact() {
  if (ValidateContract()) {
    listOfContact.push({
      ContactName: fNmaeTag.value,
      ContactNumber: phoneNumberTag.value,
      ContactEmail: emailTag.value,
      ContactAddress: AddressTag.value,
      ContatcGroup: SelectedGroup.value,
      ContatcNotes: notesTage.value,
      ConcactFavorite: favouriteTag.checked,
      ConcactEmergency: EmergencyTag.checked,
    });
    localStorage.setItem("listOfContact", JSON.stringify(listOfContact));
    Swal.fire({
      icon: "success",
      title: "Contact Added",
      timer: 1500,
      showConfirmButton: true,
    });
    clearData();
    displayContact();
    console.log(listOfContact);
  }
}
var conatctCarotna = "";

function ValidateContract() {
  var regexPhoneNumber = /^(01)[0,1,2,5][0-9]{8}$/;
  var regexEmail =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  if (fNmaeTag.value.trim() == "") {
    Swal.fire({
      icon: "error",
      title: "First Name must be Added",
      showConfirmButton: true,
    });
    return false;
  }
  if (phoneNumberTag.value.trim() == "") {
    Swal.fire({
      icon: "error",
      title: "Phone Number must be Added",
      showConfirmButton: true,
    });
    return false;
  }
  if (!regexPhoneNumber.test(phoneNumberTag.value.trim())) {
    Swal.fire({
      icon: "error",
      title: "Phone Number must be 11 number start with 01 ",
      showConfirmButton: true,
    });
    return false;
  }

  for (var i = 0; i < listOfContact.length; i++) {
    if (phoneNumberTag.value.trim() == listOfContact[i].ContactNumber) {
      Swal.fire({
        icon: "error",
        title: "Phone Number Already Used",
        showConfirmButton: true,
      });
      return false;
    }
  }

  if (emailTag.value.trim() == "") {
    Swal.fire({
      icon: "error",
      title: "Please Enter your email address",
      showConfirmButton: true,
    });
    return false;
  }
  if (!regexEmail.test(emailTag.value.trim())) {
    Swal.fire({
      icon: "error",
      title: "Not a vaild Email Format ",
      showConfirmButton: true,
    });
    return false;
  }
  if (AddressTag.value.trim() == "") {
    Swal.fire({
      icon: "error",
      title: "Please Enter your  address",
      showConfirmButton: true,
    });
    return false;
  }
  if (SelectedGroup.value.trim() == "") {
    Swal.fire({
      icon: "error",
      title: "Please Choose Your Group",
      showConfirmButton: true,
    });
    return false;
  }

  return true;
}

function TotalDesign(total, favourite, emergency) {
  return ` <div class="col-6 col-lg-4">
            <div
              class="d-inline-flex align-content-center py-3 ps-3 rounded-4 gap-2 border-3 border-dark border-opacity-10 shadow border w-100"
            >
              <div class="text-center mt-2">
                <i
                  class="fa-solid fa-people-group text-light bg-main-color ps-2 pe-4 py-3 text-center rounded-3"
                ></i>
              </div>
              <div>
                <h6 class="text-dark text-opacity-50 fs-25">TOTAL</h6>
                <h3 class="fs-25">${total}</h3>
              </div>
            </div>
          </div>
          <div class="col-6 col-lg-4">
            <div
              class="d-inline-flex align-content-center py-3 ps-3 rounded-4 gap-2 border-3 border-dark border-opacity-10 shadow border w-100"
            >
              <div class="text-center mt-2">
                <i
                  class="fa-solid fa-star text-light bg-warning ps-2 pe-4 py-3 text-center rounded-3 fs-25"
                ></i>
              </div>
              <div class="">
                <h6 class="text-dark text-opacity-50 fs-25">Favorites</h6>
                <h3 class="fs-25">${favourite}</h3>
              </div>
            </div>
          </div>
          <div class="col-6 col-lg-4">
            <div
              class="d-inline-flex align-content-center py-3 ps-3 rounded-4 gap-2 border-3 border-dark border-opacity-10 shadow border w-100"
            >
              <div class="text-center mt-2">
                <i
                  class="fa-solid fa-heart-pulse text-light bg-danger ps-2 pe-4 py-3 text-center rounded-3 fs-25"
                ></i>
              </div>
              <div>
                <h6 class="text-dark text-opacity-50 fs-25">Emergency</h6>
                <h3 class="fs-25">${emergency}</h3>
              </div>
            </div>
          </div>`;
}
function displayContact() {
  var cartona = "";
  var TotalDesignData = "";
  var lengthOfArray = listOfContact.length;
  var lengthOfFavourite = listOfContact.filter(
    (listOfContact) => listOfContact.ConcactFavorite == true
  ).length;
  var lengthOfEmergency = listOfContact.filter(
    (listOfContact) => listOfContact.ConcactEmergency == true
  ).length;

  var contactFavoriteCartona=""
  for (var i = 0; i < listOfContact.length; i++) {
    cartona += ContactDesign(i);
    if (listOfContact[i].ConcactFavorite==true){
            contactFavoriteCartona += favouriteSide(i);

    }
  }
  document.getElementById("Contacts").innerHTML = cartona;
  TotalDesignData = TotalDesign(
    lengthOfArray,
    lengthOfFavourite,
    lengthOfEmergency
  );
  document.getElementById("TotalData").innerHTML = TotalDesignData;
  document.getElementById("favouriteSide").innerHTML = contactFavoriteCartona;
}

function ContactDesign(i) {
  return `
   <div class="col-lg-6">
                  <div
                    class="border border-2 border-dark border-opacity-10 bg-white p-3 rounded-4 shadow"
                  >
                    <div class="d-flex gap-3 position-relative">
                      <div
                        class="bg-blue-name px-3 text-center rounded-4 text-light d-flex align-items-center"
                      >
                        <h4 class="text-center">RM</h4>
                      </div>
                      <div class="position-absolute icon-up">
                        <i
                          class="fa-solid fa-star fs-15 bg-warning text-light justify-content-center p-2 px-3 d-flex align-items-center rounded-circle"
                        ></i>
                      </div>

                      <div class="position-absolute icon-down">
                        <i
                          class="fa-solid fa-heart-pulse fs-15 bg-danger text-light justify-content-center p-2 px-3 d-flex align-items-center rounded-circle"
                        ></i>
                      </div>
                      <div>
                        <h5>${listOfContact[i].ContactName}</h5>
                        <div class="d-flex gap-2">
                          <div class="bg-primary-subtle p-2 rounded-2">
                            <i class="fa-solid fa-phone text-primary"></i>
                          </div>
                          <h6 class="text-dark text-opacity-50">${listOfContact[i].ContactNumber}</h6>
                        </div>
                      </div>
                    </div>
                    <div class="mt-2 d-flex gap-2 align-items-center">
                      <i
                        class="fa-solid fa-envelope fs-15 bg-info-subtle text-info justify-content-center p-2 px-3 d-flex align-items-center rounded-circle"
                      ></i>
                      <h6 class="text-dark text-opacity-50">
                       ${listOfContact[i].ContactEmail}
                      </h6>
                    </div>
                    <div class="mt-2 d-flex gap-2 align-items-center">
                      <i
                        class="fa-solid fa-location-dot fs-15 bg-success-subtle text-success justify-content-center p-2 px-3 d-flex align-items-center rounded-circle"
                      ></i>
                      <h6 class="text-dark text-opacity-50 fs-15">
                       ${listOfContact[i].ContactAddress}
                      </h6>
                    </div>

                    <div class="d-flex mt-2 gap-2">
                      <div
                        class="bg-warning-subtle text-warning p-1 rounded-2 fs-15"
                      >
                        ${listOfContact[i].ContatcGroup}
                      </div>
                    
                      <div id ="Emgrgency-sec"
                        class="bg-danger-subtle text-danger p-1 rounded-2 fs-15"
                      >
                        <i class="fa-solid fa-heart-pulse fs-15"></i>
                        Emergency
                      </div>
                    </div>
                    <hr class="w-100 text-opacity-50 text-dark" />
                    <div class="d-flex justify-content-between">
                      <div class="d-flex gap-2">

                      <a href="tel:${listOfContact[i].ContactNumber}" class="text-decoration-none">         
                       <i
                          class="fa-solid fa-phone fs-15 bg-success-subtle text-success justify-content-center p-2 px-3 d-flex align-items-center rounded-circle"
                        ></i>            
                           </a>

                       
                       
                       
                       
                        <a href="mailto:${listOfContact[i].ContactEmail}"  class="text-decoration-none">
                         <i
                          class="fa-solid fa-envelope  fs-15 bg-info-subtle text-info justify-content-center p-2 px-3 d-flex align-items-center rounded-circle" 
                        >
                                                </i>

                        </a>
                        
                      </div>
                      <div class="d-flex gap-4 align-items-center">
                        <i
                          class="fa-solid fa-star fs-15 bg-warning-subtle text-warning justify-content-center p-2 px-3 d-flex align-items-center rounded-circle"
                                                onclick="btnFavorite(${i})"

                          ></i>
                        <i
                          class="fa-solid fa-heart-pulse fs-15 bg-danger-subtle text-danger justify-content-center p-2 px-3 d-flex align-items-center rounded-circle"
                        onclick="btnEmergency(${i})"
                          ></i>
                        <i
                          class="fa-solid fa-pen text-secondary text-opacity-75 Edit-icon"
                            data-bs-toggle="modal"
                            data-bs-target="#myModal"
                            onclick="FillData(${i})"
                        ></i>
                        <i
                          class="fa-solid fa-trash text-secondary text-opacity-75 delete-icon"
                          onclick="deleteItem(${i})"
                        ></i>
                      </div>
                    </div>
                  </div>
                </div>


    `;
}
function clearData() {
  fNmaeTag.value = "";
  phoneNumberTag.value = "";
  emailTag.value = "";
  AddressTag.value = "";
  SelectedGroup.value = "";
  notesTage.value = "";
  notesTage.value = "";
  favouriteTag.value = "";
  EmergencyTag.value = "";
  EmergencyTag.checked = false;
  favouriteTag.checked = false;
}
function deleteItem(ContactIndex) {
  listOfContact.splice(ContactIndex, 1);
  localStorage.setItem("listOfContact", JSON.stringify(listOfContact));
  displayContact();
}

function searchFun() {
  var userSearch = document.getElementById("searchInput").value;
  var matchedContact = "";
  for (var i = 0; i < listOfContact.length; i++) {
    if (
      listOfContact[i].ContactName.toLowerCase().includes(
        userSearch.toLowerCase()
      )
    ) {
      matchedContact += ContactDesign(i);
    }
  }
  document.getElementById("Contacts").innerHTML = matchedContact;
}

function btnFavorite(index) {
  listOfContact[index].ConcactFavorite = !listOfContact[index].ConcactFavorite;
  displayContact();
}

function btnEmergency(index) {
  listOfContact[index].ConcactEmergency =
    !listOfContact[index].ConcactEmergency;
  if (listOfContact[index].ConcactEmergency == false) {
    document.getElementById("Emgrgency-sec").style.display = "none";
  } else {
    document.getElementById("Emgrgency-sec").style.display = "inline-flex";
  }
  localStorage.setItem("listOfContact", JSON.stringify(listOfContact));

  displayContact();
}

function FillData(index) {
  fNmaeTag.value = listOfContact[index].ContactName;
  phoneNumberTag.value = listOfContact[index].ContactNumber;
  emailTag.value = listOfContact[index].ContactEmail;
  AddressTag.value = listOfContact[index].ContactAddress;
  SelectedGroup.value = listOfContact[index].ContatcGroup;
  notesTage.value = listOfContact[index].ContatcNotes;
  favouriteTag.checked = listOfContact[index].ConcactFavorite;
  EmergencyTag.checked = listOfContact[index].ConcactEmergency;
  oldPhoneNumber = listOfContact[index].ContactNumber;
  document.getElementById("btn-update").style.display = "inline";
  document.getElementById("btn-add").style.display = "none";
}

function updateData() {
  var index = listOfContact.findIndex(
    (contact) => contact.ContactNumber === oldPhoneNumber
  );
 
    listOfContact[index].ContactName = fNmaeTag.value;
    listOfContact[index].ContactNumber = phoneNumberTag.value;
    listOfContact[index].ContactEmail = emailTag.value;
    listOfContact[index].ContactAddress = AddressTag.value;
    listOfContact[index].ContatcGroup = SelectedGroup.value;
    listOfContact[index].ContatcNotes = notesTage.value;
    listOfContact[index].ConcactFavorite = favouriteTag.checked;
    listOfContact[index].ConcactEmergency = EmergencyTag.checked;
    localStorage.setItem("listOfContact", JSON.stringify(listOfContact));
    Swal.fire({
      icon: "success",
      title: "Contact Updated",
      timer: 1500,
      showConfirmButton: true,
    });
    clearData();
    displayContact();
    console.log(listOfContact);
  }


  function favouriteSide(index){
    return `     <div class="d-flex col-10">
                     <div
                        class="bg-blue-name px-1 m-2 text-center rounded-2 text-light d-flex align-items-center"
                      >
                        <h6 class="text-center">RM</h6>
                      </div>

                      <div>
                        <p>${listOfContact[index].ContactName}</p>
                        <div class="d-flex gap-2">
                          <div class="bg-primary-subtle p-1 rounded-5 d-flex justify-content-center ">
                          

                              <a
                               href="tel:${listOfContact[index].ContactNumber}"
                               class="text-decoration-none"
                             >
                               <i class="fa-solid fa-phone text-primary "></i>
                             </a>
                          </div>
                          <p class="text-dark text-opacity-50">${listOfContact[index].ContactNumber}</p>
                        </div>
                      </div>

                  </div>`;
  }

