// IPL Auction Application JavaScript

class IPLAuction {
    constructor() {
        console.log('IPL Auction constructor called');
        this.initializeData();
        this.initializeElements();
        this.bindEvents();
        this.loadTeamsData();
        this.initializeTooltips();
        this.updatePlayerDisplay();
        this.updateCounters();
        console.log('IPL Auction fully initialized');
    }

    initializeData() {
        console.log('Initializing data...');
        // Team and auction data
        this.teams = {
            "Chennai Super Kings": {"abbreviation": "CSK", "colors": ["#FFFF3C", "#004BA8"], "totalBudget": 1200000000},
            "Mumbai Indians": {"abbreviation": "MI", "colors": ["#004BA8", "#FFD700"], "totalBudget": 1200000000},
            "Royal Challengers Bangalore": {"abbreviation": "RCB", "colors": ["#EC1D23", "#FFD700"], "totalBudget": 1200000000},
            "Kolkata Knight Riders": {"abbreviation": "KKR", "colors": ["#3A225D", "#FFD700"], "totalBudget": 1200000000},
            "Delhi Capitals": {"abbreviation": "DC", "colors": ["#17479E", "#EF1E20"], "totalBudget": 1200000000},
            "Punjab Kings": {"abbreviation": "PBKS", "colors": ["#ED1C24", "#FFD700"], "totalBudget": 1200000000},
            "Rajasthan Royals": {"abbreviation": "RR", "colors": ["#E935AA", "#004BA8"], "totalBudget": 1200000000},
            "Sunrisers Hyderabad": {"abbreviation": "SRH", "colors": ["#FF6600", "#000000"], "totalBudget": 1200000000},
            "Gujarat Titans": {"abbreviation": "GT", "colors": ["#1B2951", "#FFD700"], "totalBudget": 1200000000},
            "Lucknow Super Giants": {"abbreviation": "LSG", "colors": ["#1B75BB", "#FFD700"], "totalBudget": 1200000000}
        };

        this.players = [
            {"name": "Virat Kohli", "basePrice": 150000000, "category": "Capped", "nationality": "Indian", "role": "Batsman", "experience": "15+ years"},
            {"name": "Rohit Sharma", "basePrice": 160000000, "category": "Capped", "nationality": "Indian", "role": "Batsman", "experience": "15+ years"},
            {"name": "MS Dhoni", "basePrice": 120000000, "category": "Uncapped", "nationality": "Indian", "role": "Wicket-keeper", "experience": "18+ years"},
            {"name": "Jasprit Bumrah", "basePrice": 120000000, "category": "Capped", "nationality": "Indian", "role": "Bowler", "experience": "8+ years"},
            {"name": "Rishabh Pant", "basePrice": 270000000, "category": "Capped", "nationality": "Indian", "role": "Wicket-keeper", "experience": "7+ years"},
            {"name": "Shreyas Iyer", "basePrice": 267500000, "category": "Capped", "nationality": "Indian", "role": "Batsman", "experience": "8+ years"},
            {"name": "KL Rahul", "basePrice": 140000000, "category": "Capped", "nationality": "Indian", "role": "Wicket-keeper", "experience": "9+ years"},
            {"name": "Jos Buttler", "basePrice": 157500000, "category": "Capped", "nationality": "English", "role": "Wicket-keeper", "experience": "12+ years"},
            {"name": "Pat Cummins", "basePrice": 155000000, "category": "Capped", "nationality": "Australian", "role": "Bowler", "experience": "10+ years"},
            {"name": "Mitchell Starc", "basePrice": 247500000, "category": "Capped", "nationality": "Australian", "role": "Bowler", "experience": "12+ years"},
            {"name": "Kagiso Rabada", "basePrice": 105000000, "category": "Capped", "nationality": "South African", "role": "Bowler", "experience": "8+ years"},
            {"name": "Yuzvendra Chahal", "basePrice": 180000000, "category": "Capped", "nationality": "Indian", "role": "Bowler", "experience": "10+ years"},
            {"name": "Rashid Khan", "basePrice": 180000000, "category": "Capped", "nationality": "Afghan", "role": "All-rounder", "experience": "8+ years"},
            {"name": "Glenn Maxwell", "basePrice": 110000000, "category": "Capped", "nationality": "Australian", "role": "All-rounder", "experience": "12+ years"},
            {"name": "Ben Stokes", "basePrice": 162500000, "category": "Capped", "nationality": "English", "role": "All-rounder", "experience": "10+ years"},
            {"name": "Liam Livingstone", "basePrice": 85000000, "category": "Capped", "nationality": "English", "role": "All-rounder", "experience": "8+ years"},
            {"name": "Quinton de Kock", "basePrice": 35000000, "category": "Capped", "nationality": "South African", "role": "Wicket-keeper", "experience": "10+ years"},
            {"name": "David Warner", "basePrice": 26500000, "category": "Capped", "nationality": "Australian", "role": "Batsman", "experience": "15+ years"},
            {"name": "Shubman Gill", "basePrice": 95000000, "category": "Capped", "nationality": "Indian", "role": "Batsman", "experience": "5+ years"},
            {"name": "Hardik Pandya", "basePrice": 57000000, "category": "Capped", "nationality": "Indian", "role": "All-rounder", "experience": "8+ years"},
            {"name": "Vaibhav Suryavanshi", "basePrice": 11000000, "category": "Uncapped", "nationality": "Indian", "role": "Batsman", "experience": "1+ years"},
            {"name": "Anshul Kamboj", "basePrice": 34000000, "category": "Uncapped", "nationality": "Indian", "role": "Bowler", "experience": "2+ years"},
            {"name": "Naman Dhir", "basePrice": 52500000, "category": "Uncapped", "nationality": "Indian", "role": "All-rounder", "experience": "2+ years"},
            {"name": "Priyansh Arya", "basePrice": 38000000, "category": "Uncapped", "nationality": "Indian", "role": "Batsman", "experience": "1+ years"},
            {"name": "Nehal Wadhera", "basePrice": 42500000, "category": "Uncapped", "nationality": "Indian", "role": "Batsman", "experience": "2+ years"}
        ];

        // Auction state
        this.auctionState = {
            selectedTeam: null,
            isCustomTeam: false,
            totalBudget: 1200000000, // 120 crores
            remainingBudget: 1200000000,
            purchasedPlayers: [],
            currentPlayerIndex: 0,
            currentBid: 0,
            rtmCards: 6,
            maxSquadSize: 25,
            editMode: false,
            filters: {
                capped: false,
                uncapped: false
            }
        };

        this.filteredPlayers = [...this.players];
        console.log('Data initialized. Players:', this.players.length);
    }

    initializeElements() {
        console.log('Initializing elements...');
        // Get all required elements
        this.selectTeamBtn = document.getElementById('selectTeamBtn');
        this.customTeamBtn = document.getElementById('customTeamBtn');
        this.teamSelector = document.getElementById('teamSelector');
        this.customTeamInput = document.getElementById('customTeamInput');
        this.iplTeamSelect = document.getElementById('iplTeamSelect');
        this.customTeamName = document.getElementById('customTeamName');
        this.confirmCustomTeam = document.getElementById('confirmCustomTeam');
        this.selectedTeam = document.getElementById('selectedTeam');
        this.teamName = document.getElementById('teamName');
        this.totalBudget = document.getElementById('totalBudget');

        // Control panel elements
        this.maxPlayersBtn = document.getElementById('maxPlayersBtn');
        this.rtmBtn = document.getElementById('rtmBtn');
        this.uncappedBtn = document.getElementById('uncappedBtn');
        this.cappedBtn = document.getElementById('cappedBtn');
        this.budgetBtn = document.getElementById('budgetBtn');

        // Player card elements
        this.prevPlayer = document.getElementById('prevPlayer');
        this.nextPlayer = document.getElementById('nextPlayer');
        this.playerName = document.getElementById('playerName');
        this.playerCategory = document.getElementById('playerCategory');
        this.playerNationality = document.getElementById('playerNationality');
        this.playerRole = document.getElementById('playerRole');
        this.basePrice = document.getElementById('basePrice');
        this.currentBid = document.getElementById('currentBid');
        this.increaseBid = document.getElementById('increaseBid');
        this.buyPlayer = document.getElementById('buyPlayer');
        this.skipPlayer = document.getElementById('skipPlayer');

        // Management elements
        this.addPlayerBtn = document.getElementById('addPlayerBtn');
        this.removePlayerBtn = document.getElementById('removePlayerBtn');
        this.editModeBtn = document.getElementById('editModeBtn');

        // Purchased players section
        this.purchasedList = document.getElementById('purchasedList');
        this.playersCount = document.getElementById('playersCount');
        this.totalSpent = document.getElementById('totalSpent');

        // Action bar elements
        this.saveSession = document.getElementById('saveSession');
        this.loadSession = document.getElementById('loadSession');
        this.newAuction = document.getElementById('newAuction');
        this.exportExcel = document.getElementById('exportExcel');
        this.exportPDF = document.getElementById('exportPDF');

        // Modal elements
        this.addPlayerModal = document.getElementById('addPlayerModal');
        this.confirmAddPlayer = document.getElementById('confirmAddPlayer');

        // Counters
        this.squadCount = document.getElementById('squadCount');
        this.rtmCount = document.getElementById('rtmCount');
        this.uncappedCount = document.getElementById('uncappedCount');
        this.cappedCount = document.getElementById('cappedCount');
        this.remainingBudgetEl = document.getElementById('remainingBudget');

        // Other elements
        this.tooltip = document.getElementById('tooltip');
        this.successMessage = document.getElementById('successMessage');
        this.sessionStatus = document.getElementById('sessionStatus');

        console.log('Elements initialized');
    }

    bindEvents() {
        console.log('Binding events...');
        
        // Team selection events with error handling
        if (this.selectTeamBtn) {
            this.selectTeamBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Select team button clicked');
                this.showTeamSelector();
            });
        }
        
        if (this.customTeamBtn) {
            this.customTeamBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Custom team button clicked');
                this.showCustomTeamInput();
            });
        }
        
        if (this.iplTeamSelect) {
            this.iplTeamSelect.addEventListener('change', (e) => {
                console.log('IPL team selected:', e.target.value);
                this.selectIPLTeam(e.target.value);
            });
        }
        
        if (this.confirmCustomTeam) {
            this.confirmCustomTeam.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Confirm custom team clicked');
                this.confirmCustomTeamName();
            });
        }

        // Filter events
        if (this.uncappedBtn) {
            this.uncappedBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Uncapped filter clicked');
                this.toggleFilter('uncapped');
            });
        }
        
        if (this.cappedBtn) {
            this.cappedBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Capped filter clicked');
                this.toggleFilter('capped');
            });
        }

        // Player navigation events
        if (this.prevPlayer) {
            this.prevPlayer.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Previous player clicked');
                this.navigatePlayer(-1);
            });
        }
        
        if (this.nextPlayer) {
            this.nextPlayer.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Next player clicked');
                this.navigatePlayer(1);
            });
        }

        // Bidding events
        if (this.increaseBid) {
            this.increaseBid.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Increase bid clicked');
                this.increaseBidAmount();
            });
        }
        
        if (this.buyPlayer) {
            this.buyPlayer.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Buy player clicked');
                this.buyCurrentPlayer();
            });
        }
        
        if (this.skipPlayer) {
            this.skipPlayer.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Skip player clicked');
                this.skipCurrentPlayer();
            });
        }

        // Player management events
        if (this.addPlayerBtn) {
            this.addPlayerBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Add player button clicked');
                this.showAddPlayerModal();
            });
        }
        
        if (this.removePlayerBtn) {
            this.removePlayerBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Remove player clicked');
                this.removeCurrentPlayer();
            });
        }
        
        if (this.editModeBtn) {
            this.editModeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Edit mode clicked');
                this.toggleEditMode();
            });
        }
        
        if (this.confirmAddPlayer) {
            this.confirmAddPlayer.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Confirm add player clicked');
                this.addNewPlayer();
            });
        }

        // Action bar events
        if (this.saveSession) {
            this.saveSession.addEventListener('click', (e) => {
                e.preventDefault();
                this.saveSessionData();
            });
        }
        
        if (this.loadSession) {
            this.loadSession.addEventListener('click', (e) => {
                e.preventDefault();
                this.loadSessionData();
            });
        }
        
        if (this.newAuction) {
            this.newAuction.addEventListener('click', (e) => {
                e.preventDefault();
                this.startNewAuction();
            });
        }
        
        if (this.exportExcel) {
            this.exportExcel.addEventListener('click', (e) => {
                e.preventDefault();
                this.exportToExcel();
            });
        }
        
        if (this.exportPDF) {
            this.exportPDF.addEventListener('click', (e) => {
                e.preventDefault();
                this.exportToPDF();
            });
        }

        console.log('Events bound successfully');
    }

    loadTeamsData() {
        console.log('Loading teams data...');
        if (!this.iplTeamSelect) return;
        
        // Clear existing options
        this.iplTeamSelect.innerHTML = '<option value="">Choose your IPL Team</option>';
        
        // Populate IPL teams dropdown
        Object.keys(this.teams).forEach(teamName => {
            const option = document.createElement('option');
            option.value = teamName;
            option.textContent = `${teamName} (${this.teams[teamName].abbreviation})`;
            this.iplTeamSelect.appendChild(option);
        });
        
        console.log('Teams loaded:', Object.keys(this.teams).length);
    }

    initializeTooltips() {
        // Add hover tooltips for control buttons
        const controlBtns = [this.maxPlayersBtn, this.rtmBtn, this.uncappedBtn, this.cappedBtn, this.budgetBtn];
        
        controlBtns.forEach(btn => {
            if (btn) {
                btn.addEventListener('mouseenter', (e) => this.showTooltip(e));
                btn.addEventListener('mouseleave', () => this.hideTooltip());
                btn.addEventListener('mousemove', (e) => this.updateTooltipPosition(e));
            }
        });
    }

    showTeamSelector() {
        console.log('Showing team selector');
        this.selectTeamBtn.classList.add('active');
        this.customTeamBtn.classList.remove('active');
        this.teamSelector.classList.remove('hidden');
        this.customTeamInput.classList.add('hidden');
        this.auctionState.isCustomTeam = false;
    }

    showCustomTeamInput() {
        console.log('Showing custom team input');
        this.customTeamBtn.classList.add('active');
        this.selectTeamBtn.classList.remove('active');
        this.customTeamInput.classList.remove('hidden');
        this.teamSelector.classList.add('hidden');
        this.auctionState.isCustomTeam = true;
        if (this.customTeamName) this.customTeamName.focus();
    }

    selectIPLTeam(teamName) {
        if (!teamName) return;
        
        console.log('IPL team selected:', teamName);
        this.auctionState.selectedTeam = teamName;
        this.auctionState.totalBudget = this.teams[teamName].totalBudget;
        this.auctionState.remainingBudget = this.auctionState.totalBudget;
        
        this.showSelectedTeam(teamName, false);
        this.enableAuction();
    }

    confirmCustomTeamName() {
        const teamName = this.customTeamName ? this.customTeamName.value.trim() : '';
        if (!teamName) {
            this.showError('Please enter a team name');
            return;
        }
        
        console.log('Custom team confirmed:', teamName);
        this.auctionState.selectedTeam = teamName;
        this.auctionState.totalBudget = 1200000000;
        this.auctionState.remainingBudget = this.auctionState.totalBudget;
        
        this.showSelectedTeam(teamName, true);
        this.enableAuction();
    }

    showSelectedTeam(teamName, isCustom) {
        if (this.teamName) this.teamName.textContent = teamName;
        if (this.totalBudget) this.totalBudget.textContent = this.formatCurrency(this.auctionState.totalBudget);
        if (this.selectedTeam) this.selectedTeam.classList.remove('hidden');
        if (this.teamSelector) this.teamSelector.classList.add('hidden');
        if (this.customTeamInput) this.customTeamInput.classList.add('hidden');
        
        this.showSuccess(`${isCustom ? 'Custom' : 'IPL'} team "${teamName}" selected!`);
    }

    enableAuction() {
        console.log('Enabling auction for:', this.auctionState.selectedTeam);
        // Enable player navigation and bidding
        this.updatePlayerDisplay();
        this.updateNavigation();
        this.updateBiddingControls();
        this.updateCounters();
        
        // Update session status
        if (this.sessionStatus) this.sessionStatus.textContent = 'Auction Active';
    }

    updatePlayerDisplay() {
        console.log('Updating player display. Filtered players:', this.filteredPlayers.length);
        
        if (this.filteredPlayers.length === 0) {
            if (this.playerName) this.playerName.textContent = 'No players available';
            if (this.playerCategory) this.playerCategory.textContent = '-';
            if (this.playerNationality) this.playerNationality.textContent = '-';
            if (this.playerRole) this.playerRole.textContent = '-';
            if (this.basePrice) this.basePrice.textContent = '-';
            if (this.currentBid) this.currentBid.textContent = '-';
            return;
        }

        const player = this.filteredPlayers[this.auctionState.currentPlayerIndex];
        if (!player) return;

        console.log('Displaying player:', player.name);
        
        if (this.playerName) this.playerName.textContent = player.name;
        if (this.playerCategory) this.playerCategory.textContent = player.category;
        if (this.playerNationality) this.playerNationality.textContent = player.nationality;
        if (this.playerRole) this.playerRole.textContent = player.role;
        if (this.basePrice) this.basePrice.textContent = this.formatCurrency(player.basePrice);
        
        this.auctionState.currentBid = player.basePrice;
        if (this.currentBid) this.currentBid.textContent = this.formatCurrency(this.auctionState.currentBid);
    }

    updateNavigation() {
        if (this.prevPlayer) this.prevPlayer.disabled = this.auctionState.currentPlayerIndex === 0;
        if (this.nextPlayer) this.nextPlayer.disabled = this.auctionState.currentPlayerIndex >= this.filteredPlayers.length - 1;
    }

    updateBiddingControls() {
        const hasTeam = !!this.auctionState.selectedTeam;
        const hasPlayers = this.filteredPlayers.length > 0;
        const canAfford = this.auctionState.remainingBudget >= this.auctionState.currentBid;
        
        if (this.increaseBid) {
            this.increaseBid.disabled = !hasTeam || !hasPlayers || !canAfford;
            // Update bid increment
            const increment = this.getBidIncrement();
            this.increaseBid.textContent = `Increase Bid (+${this.formatCurrency(increment)})`;
        }
        
        if (this.buyPlayer) this.buyPlayer.disabled = !hasTeam || !hasPlayers || !canAfford;
        if (this.skipPlayer) this.skipPlayer.disabled = !hasTeam || !hasPlayers;
        
        console.log('Bidding controls updated. Can bid:', !this.increaseBid?.disabled);
    }

    getBidIncrement() {
        if (this.auctionState.currentBid < 100000000) { // Under 10 crores
            return 2000000; // 20 lakhs
        } else if (this.auctionState.currentBid < 500000000) { // Under 50 crores
            return 2500000; // 25 lakhs
        } else {
            return 5000000; // 50 lakhs
        }
    }

    navigatePlayer(direction) {
        console.log('Navigating player:', direction);
        this.auctionState.currentPlayerIndex += direction;
        this.auctionState.currentPlayerIndex = Math.max(0, Math.min(this.auctionState.currentPlayerIndex, this.filteredPlayers.length - 1));
        
        this.updatePlayerDisplay();
        this.updateNavigation();
        this.updateBiddingControls();
    }

    increaseBidAmount() {
        console.log('Increasing bid amount');
        if (!this.auctionState.selectedTeam || this.filteredPlayers.length === 0) {
            console.log('Cannot increase bid: no team or no players');
            return;
        }
        
        const increment = this.getBidIncrement();
        const newBid = this.auctionState.currentBid + increment;
        
        console.log('Current bid:', this.auctionState.currentBid, 'New bid:', newBid, 'Budget:', this.auctionState.remainingBudget);
        
        if (newBid > this.auctionState.remainingBudget) {
            this.showError('Insufficient budget for this bid!');
            return;
        }
        
        this.auctionState.currentBid = newBid;
        if (this.currentBid) this.currentBid.textContent = this.formatCurrency(this.auctionState.currentBid);
        this.updateBiddingControls();
        
        this.showSuccess(`Bid increased to ${this.formatCurrency(newBid)}`);
    }

    buyCurrentPlayer() {
        console.log('Buying current player');
        if (!this.auctionState.selectedTeam || this.filteredPlayers.length === 0) {
            console.log('Cannot buy: no team or no players');
            return;
        }
        
        const player = this.filteredPlayers[this.auctionState.currentPlayerIndex];
        if (!player) {
            console.log('No player found at current index');
            return;
        }

        if (this.auctionState.currentBid > this.auctionState.remainingBudget) {
            this.showError('Insufficient budget!');
            return;
        }

        if (this.auctionState.purchasedPlayers.length >= this.auctionState.maxSquadSize) {
            this.showError('Squad is full!');
            return;
        }

        console.log('Purchasing player:', player.name, 'for', this.auctionState.currentBid);

        // Add to purchased players
        const purchasedPlayer = {
            ...player,
            purchasePrice: this.auctionState.currentBid,
            purchaseIndex: this.auctionState.purchasedPlayers.length
        };
        
        this.auctionState.purchasedPlayers.push(purchasedPlayer);
        this.auctionState.remainingBudget -= this.auctionState.currentBid;
        
        // Remove from available players
        this.players = this.players.filter(p => p.name !== player.name);
        this.applyFilters();
        
        // Update display
        this.updatePurchasedPlayersList();
        this.updateCounters();
        this.showSuccess(`${player.name} purchased for ${this.formatCurrency(this.auctionState.currentBid)}!`);
        
        // Move to next player
        if (this.auctionState.currentPlayerIndex >= this.filteredPlayers.length) {
            this.auctionState.currentPlayerIndex = Math.max(0, this.filteredPlayers.length - 1);
        }
        
        this.updatePlayerDisplay();
        this.updateNavigation();
        this.updateBiddingControls();
    }

    skipCurrentPlayer() {
        console.log('Skipping current player');
        if (!this.auctionState.selectedTeam || this.filteredPlayers.length === 0) return;
        
        // Move to next player
        if (this.auctionState.currentPlayerIndex < this.filteredPlayers.length - 1) {
            this.auctionState.currentPlayerIndex++;
        } else {
            this.auctionState.currentPlayerIndex = 0;
        }
        
        this.updatePlayerDisplay();
        this.updateNavigation();
        this.updateBiddingControls();
    }

    toggleFilter(filterType) {
        console.log('Toggling filter:', filterType);
        this.auctionState.filters[filterType] = !this.auctionState.filters[filterType];
        
        if (filterType === 'capped' && this.cappedBtn) {
            this.cappedBtn.classList.toggle('active', this.auctionState.filters.capped);
        } else if (filterType === 'uncapped' && this.uncappedBtn) {
            this.uncappedBtn.classList.toggle('active', this.auctionState.filters.uncapped);
        }
        
        this.applyFilters();
        this.auctionState.currentPlayerIndex = 0;
        this.updatePlayerDisplay();
        this.updateNavigation();
        this.updateBiddingControls();
    }

    applyFilters() {
        this.filteredPlayers = [...this.players];
        
        if (this.auctionState.filters.capped && !this.auctionState.filters.uncapped) {
            this.filteredPlayers = this.filteredPlayers.filter(p => p.category === 'Capped');
        } else if (this.auctionState.filters.uncapped && !this.auctionState.filters.capped) {
            this.filteredPlayers = this.filteredPlayers.filter(p => p.category === 'Uncapped');
        }
        
        console.log('Filters applied. Available players:', this.filteredPlayers.length);
    }

    updateCounters() {
        if (this.squadCount) this.squadCount.textContent = `${this.auctionState.purchasedPlayers.length}/${this.auctionState.maxSquadSize}`;
        if (this.rtmCount) this.rtmCount.textContent = this.auctionState.rtmCards.toString();
        if (this.remainingBudgetEl) this.remainingBudgetEl.textContent = this.formatCurrency(this.auctionState.remainingBudget, true);
        
        const cappedInSquad = this.auctionState.purchasedPlayers.filter(p => p.category === 'Capped').length;
        const uncappedInSquad = this.auctionState.purchasedPlayers.filter(p => p.category === 'Uncapped').length;
        
        if (this.cappedCount) this.cappedCount.textContent = cappedInSquad.toString();
        if (this.uncappedCount) this.uncappedCount.textContent = uncappedInSquad.toString();
        
        // Update purchased section stats
        if (this.playersCount) this.playersCount.textContent = `${this.auctionState.purchasedPlayers.length} players`;
        const totalSpent = this.auctionState.totalBudget - this.auctionState.remainingBudget;
        if (this.totalSpent) this.totalSpent.textContent = `${this.formatCurrency(totalSpent, true)} spent`;
    }

    updatePurchasedPlayersList() {
        console.log('Updating purchased players list. Count:', this.auctionState.purchasedPlayers.length);
        
        if (!this.purchasedList) {
            console.log('Purchased list element not found');
            return;
        }
        
        if (this.auctionState.purchasedPlayers.length === 0) {
            this.purchasedList.innerHTML = '<p class="empty-state">No players purchased yet</p>';
            return;
        }
        
        this.purchasedList.innerHTML = '';
        
        this.auctionState.purchasedPlayers.forEach((player, index) => {
            const playerEl = document.createElement('div');
            playerEl.className = 'purchased-item fade-in';
            playerEl.innerHTML = `
                <div class="purchased-player-info">
                    <div class="purchased-player-name">${player.name}</div>
                    <div class="purchased-player-details">${player.role} • ${player.nationality} • ${player.category}</div>
                </div>
                <div class="purchased-price">${this.formatCurrency(player.purchasePrice)}</div>
                <button class="remove-player" onclick="auction.removePurchasedPlayer(${index})" title="Remove player">×</button>
            `;
            this.purchasedList.appendChild(playerEl);
        });
    }

    removePurchasedPlayer(index) {
        const player = this.auctionState.purchasedPlayers[index];
        if (!player) return;
        
        console.log('Removing purchased player:', player.name);
        
        // Add back to available players
        this.players.push({
            name: player.name,
            basePrice: player.basePrice,
            category: player.category,
            nationality: player.nationality,
            role: player.role,
            experience: player.experience
        });
        
        // Refund budget
        this.auctionState.remainingBudget += player.purchasePrice;
        
        // Remove from purchased
        this.auctionState.purchasedPlayers.splice(index, 1);
        
        // Update displays
        this.applyFilters();
        this.updatePurchasedPlayersList();
        this.updateCounters();
        this.updateBiddingControls();
        
        this.showSuccess(`${player.name} removed from squad`);
    }

    showAddPlayerModal() {
        console.log('Showing add player modal');
        if (this.addPlayerModal) {
            this.addPlayerModal.classList.remove('hidden');
            const nameInput = document.getElementById('newPlayerName');
            if (nameInput) nameInput.focus();
        }
    }

    addNewPlayer() {
        console.log('Adding new player');
        const name = document.getElementById('newPlayerName')?.value?.trim();
        const priceInput = document.getElementById('newPlayerPrice')?.value;
        const price = parseFloat(priceInput) * 10000000; // Convert crores to units
        const category = document.getElementById('newPlayerCategory')?.value;
        const nationality = document.getElementById('newPlayerNationality')?.value;
        const role = document.getElementById('newPlayerRole')?.value;
        
        if (!name || !priceInput || price < 3000000) {
            this.showError('Please fill all fields correctly. Minimum base price is ₹0.3 Cr');
            return;
        }
        
        const newPlayer = {
            name,
            basePrice: price,
            category,
            nationality,
            role,
            experience: '1+ years'
        };
        
        console.log('New player created:', newPlayer);
        
        this.players.push(newPlayer);
        this.applyFilters();
        this.updatePlayerDisplay();
        this.updateBiddingControls();
        
        this.closeModal('addPlayerModal');
        this.showSuccess(`${name} added to auction pool`);
        
        // Clear form
        if (document.getElementById('newPlayerName')) document.getElementById('newPlayerName').value = '';
        if (document.getElementById('newPlayerPrice')) document.getElementById('newPlayerPrice').value = '';
    }

    removeCurrentPlayer() {
        if (this.filteredPlayers.length === 0) return;
        
        const player = this.filteredPlayers[this.auctionState.currentPlayerIndex];
        if (!player) return;
        
        if (confirm(`Remove ${player.name} from the auction?`)) {
            this.players = this.players.filter(p => p.name !== player.name);
            this.applyFilters();
            
            if (this.auctionState.currentPlayerIndex >= this.filteredPlayers.length) {
                this.auctionState.currentPlayerIndex = Math.max(0, this.filteredPlayers.length - 1);
            }
            
            this.updatePlayerDisplay();
            this.updateNavigation();
            this.updateBiddingControls();
            
            this.showSuccess(`${player.name} removed from auction`);
        }
    }

    toggleEditMode() {
        this.auctionState.editMode = !this.auctionState.editMode;
        if (this.editModeBtn) this.editModeBtn.classList.toggle('active', this.auctionState.editMode);
        
        if (this.playerName) this.playerName.contentEditable = this.auctionState.editMode;
        if (this.basePrice) this.basePrice.contentEditable = this.auctionState.editMode;
        
        if (this.auctionState.editMode) {
            if (this.editModeBtn) this.editModeBtn.textContent = 'Save Changes';
            this.showSuccess('Edit mode enabled - click on player name or base price to edit');
        } else {
            if (this.editModeBtn) this.editModeBtn.textContent = 'Edit Mode';
            this.savePlayerEdits();
            this.showSuccess('Changes saved');
        }
    }

    savePlayerEdits() {
        if (this.filteredPlayers.length === 0) return;
        
        const player = this.filteredPlayers[this.auctionState.currentPlayerIndex];
        if (!player) return;
        
        const newName = this.playerName?.textContent?.trim();
        const newPriceText = this.basePrice?.textContent?.replace(/[₹,\s]/g, '');
        const newPrice = this.parseCurrency(newPriceText);
        
        if (newName && newPrice > 0) {
            player.name = newName;
            player.basePrice = newPrice;
            this.auctionState.currentBid = newPrice;
            this.updatePlayerDisplay();
        }
    }

    // Tooltip methods
    showTooltip(event) {
        const btn = event.target.closest('.control-btn');
        let content = '';
        
        if (btn === this.maxPlayersBtn) {
            content = this.getSquadTooltip();
        } else if (btn === this.rtmBtn) {
            content = this.getRTMTooltip();
        } else if (btn === this.uncappedBtn) {
            content = this.getUncappedTooltip();
        } else if (btn === this.cappedBtn) {
            content = this.getCappedTooltip();
        } else if (btn === this.budgetBtn) {
            content = this.getBudgetTooltip();
        }
        
        if (this.tooltip) {
            this.tooltip.innerHTML = content;
            this.tooltip.classList.remove('hidden');
            this.updateTooltipPosition(event);
        }
    }

    getSquadTooltip() {
        if (this.auctionState.purchasedPlayers.length === 0) {
            return 'No players purchased yet';
        }
        
        const playersByRole = this.auctionState.purchasedPlayers.reduce((acc, player) => {
            acc[player.role] = (acc[player.role] || 0) + 1;
            return acc;
        }, {});
        
        let html = '<strong>Squad Composition:</strong><br>';
        Object.entries(playersByRole).forEach(([role, count]) => {
            html += `${role}: ${count}<br>`;
        });
        
        return html;
    }

    getRTMTooltip() {
        return `<strong>RTM Cards Available:</strong> ${this.auctionState.rtmCards}<br>Use RTM to retain players from previous seasons`;
    }

    getUncappedTooltip() {
        const uncappedInSquad = this.auctionState.purchasedPlayers.filter(p => p.category === 'Uncapped');
        let html = `<strong>Uncapped Players:</strong> ${uncappedInSquad.length}<br>`;
        
        if (uncappedInSquad.length > 0) {
            html += uncappedInSquad.map(p => `• ${p.name}`).join('<br>');
        } else {
            html += 'No uncapped players purchased';
        }
        
        return html;
    }

    getCappedTooltip() {
        const cappedInSquad = this.auctionState.purchasedPlayers.filter(p => p.category === 'Capped');
        let html = `<strong>Capped Players:</strong> ${cappedInSquad.length}<br>`;
        
        if (cappedInSquad.length > 0) {
            html += cappedInSquad.map(p => `• ${p.name}`).join('<br>');
        } else {
            html += 'No capped players purchased';
        }
        
        return html;
    }

    getBudgetTooltip() {
        const spent = this.auctionState.totalBudget - this.auctionState.remainingBudget;
        const percentage = ((spent / this.auctionState.totalBudget) * 100).toFixed(1);
        
        return `<strong>Budget Breakdown:</strong><br>
                Total: ${this.formatCurrency(this.auctionState.totalBudget)}<br>
                Spent: ${this.formatCurrency(spent)} (${percentage}%)<br>
                Remaining: ${this.formatCurrency(this.auctionState.remainingBudget)}`;
    }

    updateTooltipPosition(event) {
        if (this.tooltip) {
            this.tooltip.style.left = event.pageX + 10 + 'px';
            this.tooltip.style.top = event.pageY - 10 + 'px';
        }
    }

    hideTooltip() {
        if (this.tooltip) this.tooltip.classList.add('hidden');
    }

    // Session management
    saveSessionData() {
        const sessionData = {
            auctionState: this.auctionState,
            players: this.players,
            timestamp: new Date().toISOString()
        };
        
        localStorage.setItem('iplAuctionSession', JSON.stringify(sessionData));
        this.showSuccess('Session saved successfully!');
    }

    loadSessionData() {
        const savedData = localStorage.getItem('iplAuctionSession');
        if (!savedData) {
            this.showError('No saved session found');
            return;
        }
        
        try {
            const sessionData = JSON.parse(savedData);
            this.auctionState = sessionData.auctionState;
            this.players = sessionData.players;
            
            // Restore UI state
            if (this.auctionState.selectedTeam) {
                this.showSelectedTeam(this.auctionState.selectedTeam, this.auctionState.isCustomTeam);
                this.enableAuction();
            }
            
            this.applyFilters();
            this.updatePurchasedPlayersList();
            this.updateCounters();
            this.updatePlayerDisplay();
            this.updateNavigation();
            this.updateBiddingControls();
            
            if (this.sessionStatus) this.sessionStatus.textContent = `Loaded: ${new Date(sessionData.timestamp).toLocaleString()}`;
            this.showSuccess('Session loaded successfully!');
            
        } catch (error) {
            this.showError('Error loading session data');
        }
    }

    startNewAuction() {
        if (confirm('Start a new auction? This will clear all current data.')) {
            localStorage.removeItem('iplAuctionSession');
            location.reload();
        }
    }

    // Export functions
    exportToExcel() {
        if (this.auctionState.purchasedPlayers.length === 0) {
            this.showError('No players to export');
            return;
        }
        
        if (typeof XLSX === 'undefined') {
            this.showError('Excel export library not loaded');
            return;
        }
        
        const wb = XLSX.utils.book_new();
        
        // Squad sheet
        const squadData = this.auctionState.purchasedPlayers.map(player => ({
            'Player Name': player.name,
            'Role': player.role,
            'Category': player.category,
            'Nationality': player.nationality,
            'Base Price': this.formatCurrency(player.basePrice),
            'Purchase Price': this.formatCurrency(player.purchasePrice),
            'Experience': player.experience
        }));
        
        const squadSheet = XLSX.utils.json_to_sheet(squadData);
        XLSX.utils.book_append_sheet(wb, squadSheet, 'Squad');
        
        // Summary sheet
        const totalSpent = this.auctionState.totalBudget - this.auctionState.remainingBudget;
        const summaryData = [
            ['Team Name', this.auctionState.selectedTeam],
            ['Total Budget', this.formatCurrency(this.auctionState.totalBudget)],
            ['Amount Spent', this.formatCurrency(totalSpent)],
            ['Remaining Budget', this.formatCurrency(this.auctionState.remainingBudget)],
            ['Players Purchased', this.auctionState.purchasedPlayers.length],
            ['Squad Slots Remaining', this.auctionState.maxSquadSize - this.auctionState.purchasedPlayers.length],
            ['RTM Cards Remaining', this.auctionState.rtmCards]
        ];
        
        const summarySheet = XLSX.utils.aoa_to_sheet(summaryData);
        XLSX.utils.book_append_sheet(wb, summarySheet, 'Summary');
        
        XLSX.writeFile(wb, `${this.auctionState.selectedTeam}_IPL_Auction_2025.xlsx`);
        this.showSuccess('Squad exported to Excel!');
    }

    exportToPDF() {
        if (this.auctionState.purchasedPlayers.length === 0) {
            this.showError('No players to export');
            return;
        }
        
        if (typeof window.jspdf === 'undefined') {
            this.showError('PDF export library not loaded');
            return;
        }
        
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Header
        doc.setFontSize(20);
        doc.text('IPL AUCTION 2025', 20, 20);
        doc.setFontSize(16);
        doc.text(`Team: ${this.auctionState.selectedTeam}`, 20, 35);
        
        // Summary
        doc.setFontSize(12);
        const totalSpent = this.auctionState.totalBudget - this.auctionState.remainingBudget;
        doc.text(`Total Budget: ${this.formatCurrency(this.auctionState.totalBudget)}`, 20, 50);
        doc.text(`Amount Spent: ${this.formatCurrency(totalSpent)}`, 20, 60);
        doc.text(`Remaining Budget: ${this.formatCurrency(this.auctionState.remainingBudget)}`, 20, 70);
        doc.text(`Players Purchased: ${this.auctionState.purchasedPlayers.length}`, 20, 80);
        
        // Players list
        doc.setFontSize(14);
        doc.text('Squad List:', 20, 100);
        
        let yPos = 115;
        doc.setFontSize(10);
        
        this.auctionState.purchasedPlayers.forEach((player, index) => {
            if (yPos > 270) {
                doc.addPage();
                yPos = 20;
            }
            
            doc.text(`${index + 1}. ${player.name}`, 20, yPos);
            doc.text(`${player.role} • ${player.category} • ${player.nationality}`, 25, yPos + 8);
            doc.text(`Purchase Price: ${this.formatCurrency(player.purchasePrice)}`, 25, yPos + 16);
            yPos += 25;
        });
        
        doc.save(`${this.auctionState.selectedTeam}_IPL_Auction_2025.pdf`);
        this.showSuccess('Squad exported to PDF!');
    }

    // Utility functions
    formatCurrency(amount, short = false) {
        if (short) {
            if (amount >= 10000000) {
                return `₹${(amount / 10000000).toFixed(1)}Cr`;
            } else {
                return `₹${(amount / 100000).toFixed(1)}L`;
            }
        }
        
        return `₹${(amount / 10000000).toFixed(2)} Cr`;
    }

    parseCurrency(text) {
        if (!text) return 0;
        // Remove currency symbols and convert to number
        const cleanText = text.replace(/[₹,\s]/g, '');
        let multiplier = 1;
        
        if (cleanText.includes('Cr')) {
            multiplier = 10000000;
        } else if (cleanText.includes('L')) {
            multiplier = 100000;
        }
        
        const number = parseFloat(cleanText.replace(/[CrL]/g, ''));
        return number * multiplier;
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('hidden');
    }

    showSuccess(message) {
        console.log('Success:', message);
        if (this.successMessage) {
            this.successMessage.textContent = message;
            this.successMessage.classList.remove('hidden');
            setTimeout(() => {
                this.successMessage.classList.add('hidden');
            }, 3000);
        }
    }

    showError(message) {
        console.log('Error:', message);
        alert(message); // Simple error display for now
    }
}

// Global functions for inline event handlers
window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('hidden');
};

// Global variable for auction instance
window.auction = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Initializing IPL Auction...');
    try {
        window.auction = new IPLAuction();
        console.log('IPL Auction initialized successfully');
    } catch (error) {
        console.error('Failed to initialize IPL Auction:', error);
    }
});
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('./service-worker.js')
      .then(() => console.log('Service Worker registered!'));
  });
}
