console.warn("Attention : ce site web n'est qu'un TP et n'est pas destiné à un usage réel.");


document.addEventListener('DOMContentLoaded', () => {
    
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');

    if (burger) {
        burger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = burger.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }

    const inscriptionForm = document.getElementById('inscriptionForm');
    const confirmationMsg = document.getElementById('confirmationMessage');

    if (inscriptionForm) {
        inscriptionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const inputs = [
                { id: 'nom', error: 'nomError', msg: 'Le nom est requis' },
                { id: 'prenom', error: 'prenomError', msg: 'Le prénom est requis' },
                { id: 'email', error: 'emailError', msg: 'Email invalide' },
                { id: 'telephone', error: 'telephoneError', msg: 'Téléphone requis' }
            ];

            inputs.forEach(input => {
                const element = document.getElementById(input.id);
                const errorSpan = document.getElementById(input.error);
                
                if (element.value.trim() === "") {
                    errorSpan.textContent = input.msg;
                    element.style.borderColor = "#f11616";
                    isValid = false;
                } else {
                    errorSpan.textContent = "";
                    element.style.borderColor = "#ddd";
                }
            });

           const joursCoches = document.querySelectorAll('input[name="jours"]:checked');
            const joursError = document.getElementById('joursError');
            if (joursCoches.length === 0) {
                joursError.textContent = "Veuillez choisir au moins un jour.";
                isValid = false;
            } else {
                joursError.textContent = "";
            }

            if (isValid) {
               inscriptionForm.classList.add('hidden');
                confirmationMsg.classList.remove('hidden');
                console.log("Données d'inscription validées !");
            }
        });
    }

   const contactForm = document.getElementById('contactForm');
    const contactConfirmation = document.getElementById('contactConfirmation');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nom = document.getElementById('contactNom').value;
            const email = document.getElementById('contactEmail').value;
            const sujet = document.getElementById('contactSujet').value;
            const message = document.getElementById('contactMessage').value;

            if (nom && email && sujet && message) {
               contactForm.classList.add('hidden');
                contactConfirmation.classList.remove('hidden');
                console.log(`Message de ${nom} envoyé concernant : ${sujet}`);
            } else {
                alert("Veuillez remplir tous les champs du formulaire de contact.");
            }
        });
    }

    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const btn = card.querySelector('.add-btn');
        if (btn) {
            btn.addEventListener('click', () => {
                const plat = card.querySelector('.title').textContent;
                alert(`Ajouté au panier : ${plat}\n(Note: Ce ci est un TP donc aucune donnée est enregistrée)`);
            });
        }
    });
    
    let count=0;
    const display=
    document.getElementById('cart-count');
    const buttos=
    document.querySelectorAll('.add-btn');

    buttons. forEach(button=> {
        button.addEventListener('click', ()=>{
            count++
            display.innerText = count;
            console.log("Repas ajouté ! Total: "+ count)

        })
    })
});