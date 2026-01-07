function validate() {

  let uname = document.getElementById("usernamee").value;
  let pswd = document.getElementById("pswd").value;
  let cnfrmpswd = document.getElementById("cnfrmpswd").value;
  let mobno = document.getElementById("phnno").value;
  let mailid = document.getElementById("mailid").value;
  let dob = document.getElementById("dob").value;
  let address = document.getElementById("address").value;
  let qualification = document.getElementById("qualification").value;
  let resume = document.getElementById("resume").value;

  let gender = document.getElementsByName("gender");
  let skills = document.getElementsByName("skills");
  let shift = document.getElementsByName("shift");

  let passRegex = /(?=.*[a-z])(?=.*[A-Z])/;
  let mobileRegex = /^[0-9]{10}$/;

  if (uname == "") {
    alert("Please enter username");
    return false;
  }

  if (pswd == "") {
    alert("Please enter password");
    return false;
  }

  if (pswd.length < 8 || pswd.length > 12) {
    alert("Password must be 8 to 12 characters");
    return false;
  }

  if (!passRegex.test(pswd)) {
    alert("Password must contain uppercase and lowercase letters");
    return false;
  }

  if (cnfrmpswd == "") {
    alert("Please confirm password");
    return false;
  }

  if (pswd !== cnfrmpswd) {
    alert("Passwords do not match");
    return false;
  }

  let genderSelected = false;
  for (let i = 0; i < gender.length; i++) {
    if (gender[i].checked) {
      genderSelected = true;
      break;
    }
  }
  if (!genderSelected) {
    alert("Please select gender");
    return false;
  }

  if (!mobileRegex.test(mobno)) {
    alert("Enter valid 10 digit mobile number");
    return false;
  }

  if (mailid == "" || !mailid.includes(".com")) {
    alert("Enter valid email id");
    return false;
  }

  if (dob == "") {
    alert("Please select date of birth");
    return false;
  }

  if (address.trim() == "") {
    alert("Please enter address");
    return false;
  }

  if (qualification == "") {
    alert("Please select qualification");
    return false;
  }

  let skillSelected = false;
  for (let i = 0; i < skills.length; i++) {
    if (skills[i].checked) {
      skillSelected = true;
      break;
    }
  }
  if (!skillSelected) {
    alert("Please select at least one skill");
    return false;
  }

  let shiftSelected = false;
  for (let i = 0; i < shift.length; i++) {
    if (shift[i].checked) {
      shiftSelected = true;
      break;
    }
  }
  if (!shiftSelected) {
    alert("Please select preferred shift");
    return false;
  }

  if (resume == "") {
    alert("Please upload your resume");
    return false;
  }

  alert("Registration Successful!");
  return true;
}
