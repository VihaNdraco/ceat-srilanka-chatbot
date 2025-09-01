// CEAT Tyres Sri Lanka ChatBot JavaScript

class CEATChatBot {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.sendButton = document.getElementById('sendButton');
        this.isTyping = false;
        
        this.initializeKnowledgeBase();
        this.setupEventListeners();
    }

    initializeKnowledgeBase() {
        this.knowledgeBase = {
            products: {
                car_tyres: {
                    categories: [
                        "CEAT SecuraDrive - Premium passenger car tyres with enhanced safety",
                        "CEAT Fuelsmarrt - Fuel-efficient tyres for better mileage and economy",
                        "CEAT SportDrive - High-performance tyres for sport and luxury vehicles",
                        "CEAT Milaze X3 - Budget-friendly option with excellent durability",
                        "CEAT CrossDrive - SUV and crossover tyres for all-terrain performance"
                    ],
                    sizes: "Available in sizes from 13 to 22 inches for all passenger vehicles",
                    features: "Advanced German technology, superior grip, enhanced durability, locally manufactured in Sri Lanka",
                    popular_sizes: ["145/80 R12", "155/65 R14", "165/60 R14", "215/60 R17"]
                },
                motorcycle_tyres: {
                    categories: [
                        "CEAT Zoom X3 - Sport bike tyres for performance motorcycles",
                        "CEAT Gripp - All-weather performance for daily commuting",
                        "CEAT Secura - Touring and commuter bikes with long life",
                        "CEAT Zoom Plus - Premium sport touring for enhanced performance",
                        "CEAT Gripp XL - Heavy-duty motorcycles and touring bikes"
                    ],
                    sizes: "Comprehensive range for all motorcycle types and sizes",
                    features: "Superior wet grip, long-lasting tread life, excellent stability, designed for Sri Lankan road conditions",
                    popular_sizes: ["110/80-17", "90/90-17", "100/90-17", "120/80-17"]
                },
                commercial: {
                    categories: [
                        "CEAT Mile XL Pro - Truck and bus radial tyres for long-haul",
                        "CEAT Czar H.A. - Heavy-duty applications and mining",
                        "CEAT Rock XL - Mining and off-road commercial vehicles",
                        "CEAT CrossMark - Light commercial vehicles and delivery vans",
                        "CEAT Rhino Plus - Heavy commercial and industrial applications"
                    ],
                    features: "High load capacity, fuel efficiency, extended tyre life, designed for Sri Lankan commercial vehicle requirements",
                    note: "OEM partner for Tata vehicles and other commercial brands in Sri Lanka"
                }
            },
            
            company_info: {
                name: "CEAT Kelani Holdings (Pvt) Ltd",
                established: "Leading tyre manufacturer in Sri Lanka",
                market_position: "Sri Lanka's No.1 tyre brand with highest market share",
                manufacturing: "Local manufacturing facility in Kelaniya, Sri Lanka",
                capacity: "Manufactures more than half of Sri Lanka's pneumatic tyre requirements",
                technology: "Advanced German technology and international quality standards",
                certifications: "IATF 16949 certified - first tyre producer in Sri Lanka",
                partnership: "Joint venture with CEAT Limited, India (RPG Group)",
                oem_partners: ["Tata Motors", "DIMO", "Other leading automotive brands"]
            },
            
            stores: [
                {
                    name: "CEAT Sri Lanka Head Office & Factory",
                    address: "PO BOX 53, Nungamugoda, Kelaniya, Sri Lanka",
                    phone: "+94 11 778 0380",
                    phone2: "+94 11 482 2800",
                    email: "info@ceatsrilanka.com",
                    website: "www.ceatsrilanka.com",
                    type: "Head Office & Manufacturing",
                    services: ["Customer Service", "Technical Support", "Manufacturing", "Corporate Inquiries"]
                },
                {
                    name: "Ajith Tyre Traders",
                    address: "No. 194, Sri Sangaraja Mawatha, Colombo 10",
                    location: "Colombo 10",
                    type: "Authorized Dealer",
                    services: ["Tyre Sales", "Installation", "Professional Service"]
                },
                {
                    name: "Wheels Pvt Ltd",
                    address: "No. 209, Union Place, Colombo 02",
                    location: "Colombo 02",
                    type: "Authorized Dealer",
                    services: ["Tyre Sales", "Installation", "Professional Service"]
                },
                {
                    name: "Tyres Express (Pvt) Ltd",
                    address: "Various locations across Sri Lanka",
                    location: "Island-wide",
                    type: "Authorized Dealer Network",
                    services: ["Tyre Sales", "Installation", "Professional Service", "Express Service"]
                },
                {
                    name: "CEAT Authorized Dealers",
                    address: "Multiple locations across Sri Lanka",
                    location: "Island-wide Network",
                    type: "Dealer Network",
                    note: "Visit www.ceatsrilanka.com/dealer/ for complete dealer locator",
                    services: ["Tyre Sales", "Installation", "Wheel Balancing", "Alignment", "Puncture Repair"]
                }
            ],
            
            services: {
                installation: "Professional tyre installation with proper mounting and balancing",
                balancing: "Computerized wheel balancing for smooth driving experience",
                alignment: "4-wheel alignment service for optimal tyre wear and vehicle handling",
                puncture: "Expert puncture repair using industry-standard techniques",
                nitrogen: "Nitrogen filling for better tyre pressure retention and fuel economy"
            },
            
            pricing: {
                car_ranges: "Car tyres range from Rs. 8,500 to Rs. 35,000 depending on size and model",
                bike_ranges: "Motorcycle tyres range from Rs. 2,500 to Rs. 12,000",
                commercial_ranges: "Commercial tyres start from Rs. 15,000",
                installation_cost: "Installation charges: Rs. 500-1,500 per tyre",
                note: "Prices may vary based on current promotions and specific requirements"
            },
            
            warranty: {
                standard: "CEAT tyres come with manufacturer warranty",
                coverage: "Warranty covers manufacturing defects",
                duration: "Warranty period varies by tyre model (typically 2-5 years)",
                claim: "Warranty claims can be processed at any authorized CEAT dealer"
            },

            contact: {
                hotline: "+94 11 778 0380",
                phone2: "+94 11 482 2800",
                email: "info@ceatsrilanka.com",
                website: "www.ceatsrilanka.com",
                address: "PO BOX 53, Nungamugoda, Kelaniya, Sri Lanka",
                social: {
                    facebook: "CEAT Sri Lanka",
                    instagram: "@CeatLK",
                    linkedin: "CEAT-KELANI HOLDINGS PVT LTD"
                },
                company: "CEAT Kelani Holdings (Pvt) Ltd",
                faq: "Visit www.ceatsrilanka.com/faq/ for frequently asked questions"
            }
        };

        // Common response patterns
        this.responsePatterns = [
            {
                keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
                response: "Hello! Welcome to CEAT Tyres Sri Lanka. I'm here to help you find the perfect tyres for your vehicle. What can I assist you with today?"
            },
            {
                keywords: ['car tyre', 'car tyres', 'passenger car', 'automobile tyre'],
                response: () => this.getCarTyreInfo()
            },
            {
                keywords: ['bike tyre', 'motorcycle tyre', 'motorbike tyre', 'scooter tyre'],
                response: () => this.getMotorcycleTyreInfo()
            },
            {
                keywords: ['commercial tyre', 'truck tyre', 'bus tyre', 'heavy vehicle'],
                response: () => this.getCommercialTyreInfo()
            },
            {
                keywords: ['store', 'shop', 'location', 'branch', 'where can i buy'],
                response: () => this.getStoreLocations()
            },
            {
                keywords: ['price', 'cost', 'how much', 'pricing', 'rate'],
                response: () => this.getPricingInfo()
            },
            {
                keywords: ['service', 'installation', 'fitting', 'balance', 'alignment'],
                response: () => this.getServiceInfo()
            },
            {
                keywords: ['contact', 'phone', 'call', 'email', 'reach'],
                response: () => this.getContactInfo()
            },
            {
                keywords: ['warranty', 'guarantee', 'defect', 'claim'],
                response: () => this.getWarrantyInfo()
            },
            {
                keywords: ['recommend', 'suggestion', 'best tyre', 'which tyre'],
                response: "I'd be happy to recommend the best CEAT tyre for you! Could you please tell me:\n• What type of vehicle do you have?\n• What's your typical driving style (city, highway, mixed)?\n• What size tyres do you need?\n• What's your budget range?"
            },
            {
                keywords: ['fuel', 'mileage', 'efficiency', 'economy'],
                response: "For better fuel efficiency, I recommend CEAT Fuelsmarrt tyres! They're specifically designed to:\n• Reduce rolling resistance\n• Improve fuel economy by up to 5%\n• Provide excellent durability\n• Maintain optimal performance\n\nWould you like to know more about specific sizes or visit a store for installation?"
            },
            {
                keywords: ['thank', 'thanks', 'appreciate'],
                response: "You're very welcome! I'm glad I could help. If you have any more questions about CEAT tyres or need assistance finding the right tyres for your vehicle, feel free to ask. Safe driving! 🚗"
            },
            {
                keywords: ['about', 'company', 'ceat', 'who are you', 'business', 'manufacturer'],
                response: () => this.getCompanyInfo()
            },
            {
                keywords: ['technology', 'quality', 'manufacturing', 'german technology', 'local'],
                response: () => this.getTechnologyInfo()
            },
            {
                keywords: ['suv tyre', 'suv tyres', 'crossover tyre', 'four wheel drive'],
                response: () => this.getSUVTyreInfo()
            },
            {
                keywords: ['fuelsmarrt', 'fuel smart', 'fuel efficient', 'mileage tyre'],
                response: () => this.getFuelsmartInfo()
            },
            {
                keywords: ['secura drive', 'securadrive', 'premium car tyre', 'safety tyre'],
                response: () => this.getSecuraDriveInfo()
            },
            {
                keywords: ['zoom x3', 'zoom motorcycle', 'sport bike tyre', 'performance motorcycle'],
                response: () => this.getZoomX3Info()
            },
            {
                keywords: ['milaze x3', 'milaze', 'budget tyre', 'economical tyre'],
                response: () => this.getMilazeX3Info()
            },
            {
                keywords: ['installation service', 'tyre fitting', 'mounting', 'professional installation'],
                response: () => this.getInstallationInfo()
            }
        ];
    }

    setupEventListeners() {
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.chatInput.addEventListener('keypress', (e) => this.handleKeyPress(e));
    }

    handleKeyPress(event) {
        if (event.key === 'Enter') {
            this.sendMessage();
        }
    }

    async sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message || this.isTyping) return;

        this.addMessage(message, 'user');
        this.chatInput.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Simulate thinking time
        await this.delay(1000 + Math.random() * 1000);

        this.hideTypingIndicator();
        const response = this.generateResponse(message);
        this.addMessage(response, 'bot');
    }

    sendQuickMessage(message) {
        if (this.isTyping) return;
        this.chatInput.value = message;
        this.sendMessage();
    }

    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';

        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        if (typeof content === 'string') {
            messageContent.innerHTML = this.formatMessage(content);
        } else {
            messageContent.appendChild(content);
        }

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(messageContent);

        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    formatMessage(message) {
        // Convert line breaks and format lists
        return message
            .replace(/\n/g, '<br>')
            .replace(/•/g, '•')
            .replace(/(\d+\.\s)/g, '<strong>$1</strong>');
    }

    showTypingIndicator() {
        this.isTyping = true;
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-message';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        this.chatMessages.appendChild(typingDiv);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        const typingMessage = this.chatMessages.querySelector('.typing-message');
        if (typingMessage) {
            typingMessage.remove();
        }
        this.isTyping = false;
    }

    generateResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        // Check for pattern matches
        for (const pattern of this.responsePatterns) {
            if (pattern.keywords.some(keyword => lowerMessage.includes(keyword))) {
                return typeof pattern.response === 'function' ? pattern.response() : pattern.response;
            }
        }

        // Default response with helpful suggestions
        return `I understand you're asking about "${message}". Let me help you with that! Here are some things I can assist you with:

🚗 **Tyre Products**: Car tyres, motorcycle tyres, commercial tyres
📍 **Store Locations**: Find CEAT dealers near you
💰 **Pricing**: Get pricing information for different tyre models
🔧 **Services**: Installation, balancing, alignment, repairs
📞 **Contact**: Get in touch with our customer service

Could you please be more specific about what you'd like to know?`;
    }

    getCarTyreInfo() {
        const products = this.knowledgeBase.products.car_tyres;
        return `🚗 **CEAT Car Tyres for Sri Lankan Roads**

**Popular Models:**
${products.categories.map(cat => `• ${cat}`).join('\n')}

**Key Features:**
• ${products.features}
• ${products.sizes}
• Specially designed for Sri Lankan road conditions
• Available with professional installation

**Price Range:** ${this.knowledgeBase.pricing.car_ranges}

Would you like specific recommendations based on your vehicle model or driving needs?`;
    }

    getMotorcycleTyreInfo() {
        const products = this.knowledgeBase.products.motorcycle_tyres;
        return `🏍️ **CEAT Motorcycle Tyres**

**Available Models:**
${products.categories.map(cat => `• ${cat}`).join('\n')}

**Features:**
• ${products.features}
• ${products.sizes}
• Excellent performance in both dry and wet conditions

**Price Range:** ${this.knowledgeBase.pricing.bike_ranges}

Need help choosing the right tyre for your motorcycle model?`;
    }

    getCommercialTyreInfo() {
        const products = this.knowledgeBase.products.commercial;
        return `🚛 **CEAT Commercial Tyres**

**Product Range:**
${products.categories.map(cat => `• ${cat}`).join('\n')}

**Features:**
• ${products.features}
• Designed for Sri Lankan commercial vehicle requirements
• Available for trucks, buses, and light commercial vehicles

**Price Range:** ${this.knowledgeBase.pricing.commercial_ranges}

Contact us for bulk pricing and fleet solutions!`;
    }

    getStoreLocations() {
        const stores = this.knowledgeBase.stores;
        let response = "📍 **CEAT Authorized Dealers & Service Centers in Sri Lanka**\n\n";
        
        stores.forEach((store, index) => {
            response += `**${index + 1}. ${store.name}**\n`;
            response += `📍 ${store.address}\n`;
            
            if (store.phone) {
                response += `📞 ${store.phone}`;
                if (store.phone2) response += ` / ${store.phone2}`;
                response += "\n";
            }
            
            if (store.email) {
                response += `📧 ${store.email}\n`;
            }
            
            if (store.location) {
                response += `🏢 Area: ${store.location}\n`;
            }
            
            if (store.type) {
                response += `🏷️ Type: ${store.type}\n`;
            }
            
            response += `🔧 Services: ${store.services.join(', ')}\n`;
            
            if (store.note) {
                response += `ℹ️ ${store.note}\n`;
            }
            
            response += "\n";
        });
        
        response += "**For Complete Dealer Network:**\n";
        response += "🌐 Visit: www.ceatsrilanka.com/dealer/\n";
        response += "📞 Call: +94 11 778 0380\n";
        response += "📧 Email: info@ceatsrilanka.com";
        
        return response;
    }

    getPricingInfo() {
        const pricing = this.knowledgeBase.pricing;
        return `💰 **CEAT Tyres Pricing in Sri Lanka**

**Car Tyres:** ${pricing.car_ranges}
**Motorcycle Tyres:** ${pricing.bike_ranges}
**Commercial Tyres:** ${pricing.commercial_ranges}

**Installation & Services:**
${pricing.installation_cost}

**Note:** ${pricing.note}

For exact pricing on specific models, please visit our stores or call our hotline: ${this.knowledgeBase.contact.hotline}`;
    }

    getServiceInfo() {
        const services = this.knowledgeBase.services;
        return `🔧 **CEAT Service Center Offerings**

**Available Services:**
• **Installation:** ${services.installation}
• **Wheel Balancing:** ${services.balancing}
• **4-Wheel Alignment:** ${services.alignment}
• **Puncture Repair:** ${services.puncture}
• **Nitrogen Filling:** ${services.nitrogen}

**Professional Installation Included:**
✓ Proper mounting and balancing
✓ Valve replacement
✓ Tyre pressure check
✓ Safety inspection

Visit any CEAT authorized dealer for these services!`;
    }

    getContactInfo() {
        const contact = this.knowledgeBase.contact;
        const company = this.knowledgeBase.company_info;
        return `📞 **Contact CEAT Sri Lanka**

**${company.name}**
🏢 ${contact.address}

**Customer Service:**
📞 Primary: ${contact.hotline}
📞 Secondary: ${contact.phone2}
📧 Email: ${contact.email}
🌐 Website: ${contact.website}

**Social Media:**
📘 Facebook: ${contact.social.facebook}
📸 Instagram: ${contact.social.instagram}
💼 LinkedIn: ${contact.social.linkedin}

**For Support:**
• General inquiries and product information
• Technical support and specifications
• Dealer network and locations
• Pricing and availability
• Dealership opportunities

**FAQ & Help:**
${contact.faq}

Our customer service team is ready to help you find the perfect tyres for your vehicle!`;
    }

    getWarrantyInfo() {
        const warranty = this.knowledgeBase.warranty;
        return `🛡️ **CEAT Tyre Warranty Information**

**Coverage:** ${warranty.coverage}
**Duration:** ${warranty.duration}
**Standard Policy:** ${warranty.standard}

**Warranty Claims:**
${warranty.claim}

**What's Covered:**
✓ Manufacturing defects
✓ Premature wear under normal usage
✓ Structural failures

**Not Covered:**
✗ Damage from road hazards
✗ Improper usage or maintenance
✗ Normal wear and tear

For warranty claims, bring your purchase receipt to any authorized CEAT dealer.`;
    }

    getCompanyInfo() {
        const company = this.knowledgeBase.company_info;
        return `🏢 **About CEAT Sri Lanka**

**${company.name}**
🏆 ${company.market_position}
🏭 ${company.manufacturing}
📊 ${company.capacity}

**Technology & Quality:**
🔧 ${company.technology}
🏅 ${company.certifications}
🤝 ${company.partnership}

**OEM Partnerships:**
${company.oem_partners.map(partner => `• ${partner}`).join('\n')}

**Why Choose CEAT Sri Lanka?**
• Local manufacturing ensures competitive pricing
• Advanced German technology for superior quality
• Extensive dealer network across Sri Lanka
• Trusted by leading automotive brands
• Over 90 years of global tyre expertise

For more information, visit: www.ceatsrilanka.com`;
    }

    getTechnologyInfo() {
        const company = this.knowledgeBase.company_info;
        return `🔬 **CEAT Technology & Manufacturing Excellence**

**Manufacturing Facility:**
🏭 Located in Kelaniya, Sri Lanka
🏭 ${company.capacity}
🏭 State-of-the-art production facility

**Technology:**
🔧 ${company.technology}
📊 Advanced radial tyre manufacturing
📊 Computerized quality control systems
📊 Environmental-friendly production processes

**Quality Certifications:**
🏅 ${company.certifications}
🏅 International quality standards compliance
🏅 Rigorous testing and quality assurance

**Local Advantages:**
• No import duties - competitive pricing
• Quick delivery and availability
• Local technical support
• Understanding of Sri Lankan road conditions
• Customized products for local market needs

CEAT Sri Lanka combines global expertise with local manufacturing excellence!`;
    }

    getSUVTyreInfo() {
        return `🚙 **CEAT SUV & Crossover Tyres**

**Recommended Models:**
• **CEAT CrossDrive** - All-terrain performance for SUVs
• **CEAT SecuraDrive SUV** - Premium safety and comfort
• **CEAT SportDrive** - High-performance for luxury SUVs

**Key Features:**
• Enhanced load capacity for heavier vehicles
• Superior traction on various terrains
• Improved stability and cornering
• Longer tread life for SUV requirements
• Available in sizes 15" to 22"

**Popular SUV Sizes:**
• 215/60 R17 • 225/65 R17 • 235/60 R18 • 255/55 R19

Would you like specific recommendations for your SUV model?`;
    }

    getFuelsmartInfo() {
        return `⛽ **CEAT Fuelsmarrt - Fuel Efficient Tyres**

**Key Benefits:**
• **Up to 5% better fuel economy**
• Reduced rolling resistance technology
• Advanced German compound technology
• Excellent wet and dry grip
• Extended tread life

**Perfect For:**
• Daily city commuting
• Long-distance highway driving
• Eco-conscious drivers
• Fleet vehicles

**Available Sizes:**
• 145/80 R12 to 215/60 R16
• Suitable for most passenger cars

**Technology:**
• Low rolling resistance compound
• Optimized tread pattern design
• Locally manufactured in Sri Lanka

Save money on fuel with CEAT Fuelsmarrt! Contact us for pricing and availability.`;
    }

    getSecuraDriveInfo() {
        return `🛡️ **CEAT SecuraDrive - Premium Safety Tyres**

**Safety Features:**
• Enhanced wet braking performance
• Superior aquaplaning resistance
• Improved cornering stability
• Reinforced sidewall construction
• Advanced tread compound for longevity

**Technology:**
• Advanced German engineering
• Multi-directional tread pattern
• Silica-enhanced compound
• Optimized contact patch design

**Ideal For:**
• Premium passenger cars
• Luxury sedans and SUVs
• Safety-conscious drivers
• High-performance vehicles

**Available Sizes:**
• 14" to 20" rim sizes
• Wide range of width and profile options

Experience premium safety and comfort with SecuraDrive!`;
    }

    getZoomX3Info() {
        return `🏍️ **CEAT Zoom X3 - Performance Motorcycle Tyres**

**Performance Features:**
• Superior grip in wet and dry conditions
• Enhanced cornering stability
• Improved braking performance
• Sport-oriented tread pattern
• High-speed stability

**Suitable For:**
• Sport motorcycles
• Performance commuting
• Weekend touring
• Track day applications

**Popular Sizes:**
• Front: 110/70-17, 120/70-17
• Rear: 140/70-17, 150/60-17, 160/60-17

**Technology:**
• Advanced compound technology
• Optimized tread design
• Enhanced carcass construction

**Price Range:** Rs. 4,500 - Rs. 12,000

Upgrade your motorcycle performance with Zoom X3!`;
    }

    getMilazeX3Info() {
        return `💰 **CEAT Milaze X3 - Budget-Friendly Excellence**

**Value Features:**
• Excellent price-to-performance ratio
• Good durability and tread life
• Reliable performance in various conditions
• Suitable for daily commuting
• Wide availability across Sri Lanka

**Perfect For:**
• Budget-conscious buyers
• First-time car owners
• Fleet vehicles
• Backup/spare tyre needs

**Popular Sizes:**
• 155/65 R14 • 165/80 R14 • 175/65 R14

**Key Benefits:**
• Affordable pricing without compromising safety
• Good wet weather performance
• Decent fuel efficiency
• Reliable for Sri Lankan road conditions

**Starting Price:** From Rs. 8,500

Quality tyres that fit your budget - choose Milaze X3!`;
    }

    getInstallationInfo() {
        return `🔧 **CEAT Professional Installation Services**

**Complete Installation Package:**
• **Tyre Mounting** - Professional mounting on rims
• **Wheel Balancing** - Computerized dynamic balancing
• **Valve Replacement** - New valve stems included
• **Pressure Check** - Proper inflation to specifications
• **Safety Inspection** - Complete safety check

**Service Locations:**
• **Head Office**: Kelaniya facility
• **Authorized Dealers**: Island-wide network
• **Mobile Service**: Available in some areas

**Installation Charges:**
• Car tyres: Rs. 500 - Rs. 1,000 per tyre
• Motorcycle tyres: Rs. 300 - Rs. 600 per tyre
• Commercial tyres: Rs. 1,500 - Rs. 3,000 per tyre

**Additional Services:**
• 4-wheel alignment
• Puncture repair
• Nitrogen filling
• Tyre rotation

**Quality Guarantee:**
• Professional technicians
• Proper tools and equipment
• Service warranty included

Visit any CEAT authorized dealer for professional installation!`;
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Global functions for quick actions
function sendQuickMessage(message) {
    if (window.chatBot) {
        window.chatBot.sendQuickMessage(message);
    }
}

function handleKeyPress(event) {
    if (window.chatBot) {
        window.chatBot.handleKeyPress(event);
    }
}

function sendMessage() {
    if (window.chatBot) {
        window.chatBot.sendMessage();
    }
}

// Initialize chatbot when page loads
document.addEventListener('DOMContentLoaded', function() {
    window.chatBot = new CEATChatBot();
    console.log('CEAT Tyres Sri Lanka ChatBot initialized successfully!');
});