function processJSON() {
    const input = document.getElementById('jsonInput').value;
    const output = document.getElementById('outputArea');
    const errorMsg = document.getElementById('error-msg');

    // Purana data saaf karein
    errorMsg.innerText = "";
    output.innerHTML = "";

    // Check karein agar input khali hai
    if (!input.trim()) {
        errorMsg.innerText = "Please paste some JSON first!";
        return;
    }

    try {
        const data = JSON.parse(input);

        let html = "<table><thead><tr><th>Key (Property)</th><th>Value (Data)</th></tr></thead><tbody>";

        // Object ke har hisse ko table row mein badalna
        for (let key in data) {
            let value = data[key];

            // Agar value ke andar mazeed data hai (object/array)
            if (typeof value === 'object' && value !== null) {
                // *** FIX: Added backticks (`) around the HTML string ***
                value = `<pre>${JSON.stringify(value, null, 2)}</pre>`;
            }

            // Table row add karein (Template Literal use karte hue)
            html += `<tr>
                        <td><strong>${key}</strong></td>
                        <td>${value}</td>
                    </tr>`;
        }

        html += "</tbody></table>";
        output.innerHTML = html;

    } catch (e) {
        console.error(e); // Console mein error dekhne ke liye
        errorMsg.innerText = "Error: JSON sahi nahi hai. Check karein brackets ( { } ) aur commas ( , ) sahi hain ya nahi.";
    }
}

function clearAll() {
    document.getElementById('jsonInput').value = "";
    document.getElementById('outputArea').innerHTML = "";
    document.getElementById('error-msg').innerText = "";
}

function downloadCSV() {
    const table = document.querySelector("table");
    if (!table) {
        alert("Pehle data visualize karein!");
        return;
    }

    let csv = [];
    const rows = table.querySelectorAll("tr");

    for (const row of rows) {
        const cols = row.querySelectorAll("td, th");
        const rowData = [];
        for (const col of cols) {
            rowData.push('"' + col.innerText.replace(/"/g, '""') + '"');
        }
        csv.push(rowData.join(","));
    }

    const csvContent = "data:text/csv;charset=utf-8," + csv.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "my_json_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}