let selectField = document.getElementById('selectField');
let selectText = document.getElementById('selectText');
let options = document.querySelectorAll('.options');
let list = document.getElementById('list');
let downIcon = document.querySelector('.fa-angle-down');


for (const opt of options) {
    opt.onclick = function(){
        selectText.textContent = this.textContent;
        list.classList.toggle('hideDropdown');
    }
}

selectField.onclick = function(){
    list.classList.toggle('hideDropdown');
    downIcon.classList.toggle('rotate');
}