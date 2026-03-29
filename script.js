
        function processName() {
            const nameInput = document.getElementById('nameInput');
            const resultDiv = document.getElementById('result');
            const errorMessage = document.getElementById('errorMessage');
            
            // Reset display
            resultDiv.style.display = 'none';
            errorMessage.style.display = 'none';
            
            // Get and validate input
            const name = nameInput.value.toLowerCase().trim();
            
            if (!/^[a-z]+$/.test(name)) {
                errorMessage.style.display = 'block';
                return;
            }
            
            // Process the name
            let resultHTML = `<h3>Results for "${name}":</h3>`;
            
            for (const char of name) {
                const value = char.charCodeAt(0) - 96;  // 'a' -> 97 in ASCII, so a=1
                resultHTML += `<div class="char-value">${char} = ${value}</div>`;
            }
            
            // Display results
            resultDiv.innerHTML = resultHTML;
            resultDiv.style.display = 'block';
        }
  