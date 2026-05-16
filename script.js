document.getElementById('fitness-form').addEventListener('submit', function(event) {
    // Αποτροπή του προεπιλεγμένου refresh της σελίδας
    event.preventDefault();

    // Λήψη των τιμών από τη φόρμα
    const userName = document.getElementById('name').value;
    const userWeight = document.getElementById('weight').value;
    const userGoal = document.getElementById('goal').value;
    const userDays = document.getElementById('days').value;

    // Εδώ κανονικά θα έστελνες αυτά τα δεδομένα στο backend σου (Node.js, Python, PHP κλπ)
    console.log("Νέα Αίτηση Προγράμματος:");
    console.log("Όνομα:", userName);
    console.log("Βάρος:", userWeight, "κιλά");
    console.log("Στόχος:", userGoal);
    console.log("Ημέρες/εβδομάδα:", userDays);

    // Ένα απλό alert για τον χρήστη
    alert(`Συγχαρητήρια ${userName}! Λάβαμε τα στοιχεία σου. Ετοιμάζουμε το πρόγραμμα σου για ${userDays} ημέρες την εβδομάδα.`);
    
    // Καθαρισμός της φόρμας
    document.getElementById('fitness-form').reset();
});