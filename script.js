var text = document.getElementById("text");
var amount = document.getElementById("amount");
var earnBtn = document.getElementById("earnBtn");
var expBtn = document.getElementById("expBtn");
var transactions = document.querySelector(".transactions");
var balanceBox = document.querySelector(".balance h2");

var balance = 0;
var totalEarn = 0;
var totalExp = 0;



function updateUI() {
  balanceBox.innerHTML = "$" + balance;
  earnBtn.getElementsByTagName("p")[0].innerHTML = "$" + totalEarn;
  expBtn.getElementsByTagName("p")[0].innerHTML = "$" + totalExp;
}



function addTransaction(textVal, amt, type) {
  var box = document.createElement("div");
  box.className = "transaction";

  var sign = (type === "credit") ? "+" : "-";
  var letter = (type === "credit") ? "C" : "D";

  box.innerHTML =
    '<div class="left">' +
      '<p>' + textVal + '</p>' +
      '<p>' + sign + ' ' + amt + '</p>' +
    '</div>' +
    '<div class="status ' + type + '">' + letter + '</div>';

  transactions.prepend(box);
}




function add(type) {
  var textVal = text.value.trim();
  var amt = Number(amount.value);

  if (!textVal || !amt) {
    alert("Enter description & amount");
    return;
  }

  if (type === "credit") {
    totalEarn += amt;
    balance += amt;
  } else {
    totalExp += amt;
    balance -= amt;
  }

  addTransaction(textVal, amt, type);
  updateUI();

  text.value = "";
  amount.value = "";
}



earnBtn.onclick = function(e) {
  e.preventDefault();
  add("credit");
};

expBtn.onclick = function(e) {
  e.preventDefault();
  add("debit");
};



updateUI();
