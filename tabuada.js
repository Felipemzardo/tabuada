// Seleção de elementos
const multiplicationForm = document.querySelector("#multiplication-form")
const numberInput = document.querySelector("#number")
const multiplicator = document.querySelector("#multiplicator")
const multiplicationTable = document.querySelector("#multiplication-operations")
const multiplicationTitle = document.querySelector("#multiplication-title span")

// Funções
function multiplication(number, multiplicatorNumber) {
    multiplicationTable.innerHTML = "";
    
        for(let i = 1; i <= multiplicatorNumber; i++){
            const result = number * i

            const tableHTML = 
                `<div class="row">
                    <div class="operations">${number} x ${i} =&nbsp</div>
                    <div class="result"> ${result}</div>
                </div>`;

            const parser = new DOMParser();
            const htmlTemplate = parser.parseFromString(tableHTML, "text/html");
            const row = htmlTemplate.querySelector(".row")
            multiplicationTable.appendChild(row)
        }

        multiplicationTitle.innerText = number;
    }

// Eventos
multiplicationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const multiplicationNumber = +numberInput.value;
    const multiplicatorNumber = +multiplicator.value;

    if (!multiplicationNumber || !multiplicatorNumber) return;

    multiplication(multiplicationNumber, multiplicatorNumber)
    
})