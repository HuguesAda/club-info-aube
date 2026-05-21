document.addEventListener('DOMContentLoaded', () => {
    
    console.log("🚀 Moteur JavaScript initialisé !");

    // ==========================================
    // 1. GESTION DU MODE SINGLE PAGE APPLICATION (SPA)
    // ==========================================
    const vueVitrine = document.getElementById('vue-vitrine');
    const sectionDashboard = document.getElementById('dashboard');
    
    if (sectionDashboard) sectionDashboard.classList.add('hidden');

    const linkDashboard = document.querySelector('a[href="#dashboard"]');
    const linkPresentation = document.querySelector('a[href="#presentation"]');
    
    // Ciblage ultra-sécurisé par ID pour le lien Contact
    const linkContact = document.getElementById('link-contact'); 

    if (linkDashboard) {
        linkDashboard.addEventListener('click', (event) => {
            event.preventDefault(); 
            vueVitrine.classList.add('hidden'); 
            sectionDashboard.classList.remove('hidden'); 
        });
    }

    if (linkPresentation) {
        linkPresentation.addEventListener('click', (event) => {
            event.preventDefault();
            sectionDashboard.classList.add('hidden'); 
            vueVitrine.classList.remove('hidden'); 
        });
    }

    // Gestion du clic sur Contact
    if (linkContact) {
        console.log("✅ Bouton Contact détecté avec succès !");
        linkContact.addEventListener('click', () => {
            // 1. On s'assure que la vitrine est visible et le dashboard caché
            sectionDashboard.classList.add('hidden'); 
            vueVitrine.classList.remove('hidden'); 
            console.log("🔄 Retour à la vitrine pour afficher les contacts.");
            
            // On laisse le comportement naturel de l'ancre (#contact) faire défiler la page
        });
    } else {
        console.error("❌ Erreur : Le JavaScript n'a pas trouvé de lien avec l'id 'link-contact' dans ton HTML !");
    }

    // ==========================================
    // 2. MOTEUR DE DONNÉES & LOCALSTORAGE
    // ==========================================
    const btnAddMember = document.getElementById('btn-add-member');
    const modalAddMember = document.getElementById('modal-add-member');
    const btnCancelModal = document.getElementById('btn-cancel-modal');
    const formAddMember = document.getElementById('form-add-member');
    const tableBody = document.getElementById('members-table-body');
    const statMembers = document.getElementById('stat-members');

    let members = JSON.parse(localStorage.getItem('donneesClubInfo')) || [
        { id: 1, nom: "Hugues Melchisédek", specialite: "Génie Logiciel (L1)", statut: "Actif" },
        { id: 2, nom: "Mariam Diallo", specialite: "Cybersécurité (L2)", statut: "Actif" }
    ];

    function sauvegarderDonnees() {
        localStorage.setItem('donneesClubInfo', JSON.stringify(members));
    }

    window.deleteMember = (id) => {
        members = members.filter(member => member.id !== id);
        sauvegarderDonnees();
        declencherRecherche(); 
    };

    function renderMembers(listeAAfficher = members) {
        if (!tableBody) return;
        
        tableBody.innerHTML = '';
        if (statMembers) statMembers.textContent = members.length;

        listeAAfficher.forEach(member => {
            const row = `
                <tr class="hover:bg-gray-750 transition-colors">
                    <td class="py-3 px-4 font-medium text-white">${member.nom}</td>
                    <td class="py-3 px-4">${member.specialite}</td>
                    <td class="py-3 px-4"><span class="px-2 py-0.5 text-xs bg-green-900 text-green-300 rounded-full font-semibold">${member.statut}</span></td>
                    <td class="py-3 px-4 text-right">
                        <button onclick="deleteMember(${member.id})" class="text-red-400 hover:text-red-500 font-bold text-sm transition-colors">Supprimer</button>
                    </td>
                </tr>
            `;
            tableBody.insertAdjacentHTML('beforeend', row);
        });
    }

    // ==========================================
    // 3. LOGIQUE DE RECHERCHE
    // ==========================================
    function declencherRecherche() {
        const barreRecherche = document.getElementById('search-input');
        if (!barreRecherche) return;
        
        const terme = barreRecherche.value.trim().toLowerCase(); 
        
        if (terme === "") {
            renderMembers(members);
            return;
        }
        
        const resultatsFiltres = members.filter(member => {
            return member.nom.toLowerCase().includes(terme) || 
                   member.specialite.toLowerCase().includes(terme);
        });
        
        renderMembers(resultatsFiltres);
    }

    document.addEventListener('input', (e) => {
        if (e.target && e.target.id === 'search-input') {
            declencherRecherche();
        }
    });

    // ==========================================
    // 4. GESTION DE LA MODALE ET DU FORMULAIRE
    // ==========================================
    if (btnAddMember) {
        btnAddMember.addEventListener('click', () => {
            modalAddMember.classList.remove('hidden');
        });
    }

    if (btnCancelModal) {
        btnCancelModal.addEventListener('click', () => {
            modalAddMember.classList.add('hidden');
            formAddMember.reset(); 
        });
    }

    if (formAddMember) {
        formAddMember.addEventListener('submit', (event) => {
            event.preventDefault();
            
            const newMember = {
                id: Date.now(), 
                nom: document.getElementById('input-nom').value,
                specialite: document.getElementById('input-specialite').value,
                statut: "Nouveau"
            };
            
            members.unshift(newMember); 
            sauvegarderDonnees(); 
            
            const barreRecherche = document.getElementById('search-input');
            if (barreRecherche) barreRecherche.value = ''; 
            
            renderMembers(); 
            modalAddMember.classList.add('hidden');
            formAddMember.reset();
        });
    }

    renderMembers();

});