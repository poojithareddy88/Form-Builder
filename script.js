function addField() {
    const labelText = document.getElementById("fieldLabel").value.trim();
    const fieldType = document.getElementById("fieldType").value;
    const form = document.getElementById("dynamicForm");

    if (labelText === "") {
        alert("Please enter a field label!");
        return;
    }

    const fieldDiv = document.createElement("div");
    fieldDiv.className = "form-field";

    const label = document.createElement("label");
    label.textContent = labelText;

    let input;

    if (fieldType === "textarea") {
        input = document.createElement("textarea");
        input.rows = 3;
    } else {
        input = document.createElement("input");
        input.type = fieldType;
    }
    input.name = labelText.toLowerCase().replace(/\s+/g, '_');

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.className = "delete-btn";
    deleteBtn.type = "button";
    deleteBtn.onclick = function () {
        fieldDiv.remove();
        toggleSubmitButton();
    };

    fieldDiv.appendChild(label);
    fieldDiv.appendChild(input);
    fieldDiv.appendChild(deleteBtn);

    form.insertBefore(fieldDiv, document.getElementById("submitBtn"));

    document.getElementById("fieldLabel").value = "";
    toggleSubmitButton();
}

function toggleSubmitButton() {
    const form = document.getElementById("dynamicForm");
    const submitBtn = document.getElementById("submitBtn");
    submitBtn.style.display = form.querySelectorAll('.form-field').length > 0 ? 'block' : 'none';
}

document.getElementById("dynamicForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    const output = document.getElementById("formOutput");
    let html = "<h3>Submitted Data:</h3>";
    for (let [key, value] of formData.entries()) {
        html += `<p><strong>${key}:</strong> ${value}</p>`;
    }
    output.innerHTML = html;
});
