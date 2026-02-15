//#region Buttons
const btnAddUser = document.getElementById("btnAddUser");
const btnDoubleMoney = document.getElementById("btnDoubleMoney");
const btnShowMillionaires = document.getElementById("btnShowMillionaires");
const btnSort = document.getElementById("btnSort");
const btnOriginal = document.getElementById("btnOriginal");
//#endregion

//#region DOM Elements
const divPersons = document.getElementById("persons");
//#endregion

//#region numbers to US dollar 
let persons = [];
let USDollar = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
//#endregion

 //#region Get new person api
const getRandomUser = async () => {
  let res = await (await fetch("https://randomuser.me/api")).json();
  let personResponse = res.results[0].name;
  let person = {
    name: `${personResponse.title} ${personResponse.first} ${personResponse.last}`,
    wealth: `${Math.random() * 10000000}`,
  };

  // Add the new person to the 'Persons' array.
  persons.push(person);

  // Display all persons after adding a new one.
  refreshDom();
};
 //#endregion

//#region AddUser
const refreshDom = () => {
  divPersons.replaceChildren();
  persons.forEach((x) => addPersonToDom(x));
};

const addPersonToDom = (p) => {
  const divPerson = document.createElement("div");
  divPerson.classList.add("person");
  divPerson.innerHTML = `<span>${p.name}</span> <span>${USDollar.format(
    p.wealth
  )}</span>`;
  divPersons.appendChild(divPerson);
};
btnAddUser.addEventListener("click", getRandomUser);
//#endregion

//#region Double Money
const doubleMoney = () => {
  persons = persons.map((person) => {
    return { ...person, wealth: person.wealth * 2 };
  });
  refreshDom();
};

btnDoubleMoney.addEventListener("click", doubleMoney);
//#endregion

//#region Show Only Millionaires
const showMillionaires = () => {
  persons = persons.filter((person) => person.wealth >= 1000000);
  refreshDom();
};

btnShowMillionaires.addEventListener("click", showMillionaires);
//#endregion

//#region Sort By Richest
const sortByRichest = () => {
  persons.sort((a, b) => b.wealth - a.wealth);
  refreshDom();
};

btnSort.addEventListener("click", sortByRichest);
//#endregion

//#region Original
const resetToOriginal = () => {
  persons = []; 
  refreshDom(); 
};

btnOriginal.addEventListener("click", resetToOriginal);
//#endregion





