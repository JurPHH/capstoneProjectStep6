const repeatableSustainableActions = {
  "Transportation & Mobility": {
    "Walk instead of drive": 10,
    "Bike instead of drive": 20,
    "Use public transport": 20,
    "Carpool / rideshare": 20,
    "Telecommute / work from home": 30,
    "Maintenance of tire pressure of vehicle": 10,
    "Practice eco-driving": 20,
    "Replace short flights with trains/buses": 50,
    "Use cargo bikes for errands": 40,
    "Remove roof racks when not needed": 10,
  },
  "Energy Use & Buildings": {
    "Turn off unused lights": 10,
    "Adjust thermostat efficiently": 10,
    "Use ceiling fans instead of AC": 10,
    "Run laundry/dishwasher at off-peak times": 20,
    "Monitor and reduce standby power": 20,
    "HVAC maintenance": 40,
    "Use energy-efficient lighting and replace bulbs as needed": 20,
    "Shift energy use to off-peak hours": 20,
    "Open/close blinds for passive heating/cooling": 10,
    "Charge EV during renewable-rich hours": 30,
    "Use smart plugs and timers": 20
  },
  "Waste Reduction & Circular Habits": {
    "Use reusable bags/bottles/containers": 10,
    "Refuse single-use plastics": 10,
    "Compost food scraps": 20,
    "Recycle correctly": 10,
    "Repair broken items": 40,
    "Buy second-hand items": 20,
    "Donate instead of discarding": 10,
    "Shop bulk/refill": 20,
    "Participate in e-waste drop-offs": 20,
    "Upcycle materials": 50,
    "Decline junk mail": 10,
    "Share/rent tools or items": 20,
    "Buy concentrated or refill products": 20,
    "Use digital receipts/tickets": 10
  },
  "Food & Diet": {
    "Eat plant-based meals": 20,
    "Buy local and seasonal food": 20,
    "Avoid food waste (meal planning, leftovers)": 20,
    "Compost food waste": 20,
    "Choose organic or sustainable products": 30,
    "Choose sustainable seafood": 30,
    "Cook at home instead of ordering takeout": 20,
    "Participate in food sharing or community fridge": 20,
    "Freeze or preserve food": 20,
    "Join CSA deliveries (or repeat subscription)": 40,
    "Use home garden produce": 20,
    "Avoid palm-oil-heavy foods": 20
  },
  "Water Conservation": {
    "Take shorter showers": 10,
    "Turn off tap while brushing teeth": 10,
    "Run full laundry/dishwasher loads": 10,
    "Water plants efficiently": 10,
    "Collect rainwater for garden": 30,
    "Fix leaks when detected": 20,
    "Use mulch to retain moisture": 20,
    "Wash car at water-efficient stations": 20,
  },
  "Consumer Choices": {
    "Buy long-lasting, quality goods": 30,
    "Avoid compulsive shopping": 10,
    "Support eco-friendly brands": 20,
    "Buy local products": 20,
    "Rent or share instead of own": 20,
    "Buy sustainable fashion or thrift clothes": 20,
    "Avoid fast fashion": 20,
    "Choose fair-trade or ethical goods": 20,
    "Avoid harmful chemicals in products": 20,
    "Use libraries instead of buying books": 10,
    "Choose low-impact textiles": 20
  },
  "Finance & Lifestyle": {
    "Support sustainable banks or funds": 30,
    "Invest in green or ESG portfolios": 40,
    "Donate to environmental NGOs or initiatives": 30,
    "Volunteer for environmental projects": 30,
    "Join advocacy campaigns": 20,
    "Buy renewable energy credits annually": 50,
    "Participate in community cleanups": 20
  },
  "Home & Personal Habits": {
    "Line-dry clothes": 10,
    "Use eco-friendly cleaning products": 20,
    "Use reusable household items": 10,
    "Conduct periodic energy/water audits": 40,
    "Maintenance of appliances": 20,
    "Reduce home heating/cooling usage": 20,
    "Sort and manage waste": 10,
    "Use energy-efficient modes on electronics": 10
  },
  "Education, Health & Awareness": {
    "Teach or share sustainability tips": 20,
    "Attend sustainability workshops": 20,
    "Continue environmental learning": 20,
    "Model eco-behavior publicly": 20,
    "Take part in community events": 10,
    "Mentor or coach others": 50,
    "Encourage peers to adopt eco-habits": 20,
    "Vote for eco-friendly policies": 50
  },
  "Workplace & Business": {
    "Recycle/compost at office": 10,
    "Participate in green office initiatives": 20,
    "Suggest improvements to sustainability policy": 30,
    "Join company volunteer days": 10,
    "Reduce paper printing": 10,
    "Encourage teleworking options": 30
  },
  "Nature & Biodiversity": {
    "Plant native plants (can repeat seasonally)": 20,
    "Maintenance of pollinator garden": 20,
    "Remove invasive species": 50,
    "Monitor wildlife or habitat (citizen science)": 20,
    "Volunteer for restoration projects": 20,
    "Compost yard waste": 20,
    "Avoid chemical pesticides": 20,
    "Restore or clean up specific site once": 50
  },
  "Events & Travel": {
    "Choose eco-lodging repeatedly": 20,
    "Offset travel emissions": 20,
    "Pack light for multiple trips": 10,
    "Participate in local ecotourism": 20,
    "Use digital tickets for travel/events": 10,
    "Choose public transit on trips": 20,
    "Support local eco-certified tour operators": 20
  }
};

const oneTimeSustainableActions = {
  "Energy & Building Upgrades": {
    "Install solar panels": 500,
    "Install solar water heater": 400,
    "Install battery storage": 500,
    "Add home insulation": 300,
    "Install double/triple-pane windows": 400,
    "Upgrade HVAC to high-efficiency model": 400,
    "Install smart thermostat": 200,
    "Replace appliances with energy-efficient ones": 500,
    "Seal air leaks": 200,
    "Install heat pump": 400,
    "Install reflective or green roof": 400,
    "Conduct professional home energy audit": 200,
    "Register for community solar program": 200,
    "Get LEED or equivalent certification": 500,
    "Retrofit building for efficiency": 500,
    "Purchase renewable energy plan": 100,
    "Install motion sensor lighting system": 200
  },
  "Transportation Investments": {
    "Buy electric/hybrid vehicle": 500,
    "Sell gas vehicle for lower-emission one": 300,
    "Buy/subscribe to bike or e-bike": 300,
    "Register for car-sharing program": 100,
    "Install home EV charger": 300,
    "Move closer to work (reducing commute)": 500,
    "Relocate for walkable lifestyle": 500
  },
  "Waste Reduction Infrastructure": {
    "Buy compost bin": 100,
    "Set up home composting system": 200,
    "Build or join community compost hub": 300,
    "Switch to reusable household items (water bottle, bags, etc.)": 100,
    "Cancel junk mail via opt-out list": 100,
    "Buy a recycling station or sort bins": 100,
    "Install greywater or rainwater harvesting system": 400,
    "Subscribe to community recycling/compost program": 200,
    "Join or start tool-sharing library": 300,
    "Subscribe to refill product delivery service": 200,
    "Install water-efficient fixtures (toilets, showerheads)": 200,
    "Install smart irrigation system": 300
  },
  "Food & Garden": {
    "Start a home garden": 200,
    "Join a community garden": 200,
    "Build compost pile or worm bin": 200,
    "Buy efficient cooking appliances": 400,
  },
  "Finance & Policy": {
    "Move money to ethical bank / credit union": 200,
    "Set up green investment portfolio": 300,
    "Switch to green electricity provider": 100,
    "Buy carbon offset plan subscription (initial setup)": 100,
    "Sign up for community solar or wind project": 200,
    "Join NGO or climate organization (membership signup)": 100
  },
  "Nature & Land Use": {
    "Set up rain garden or native habitat": 300,
    "Build birdhouses / pollinator hotels": 200,
    "Donate land or easement for conservation": 500,
    "Adopt a park or local restoration site": 500
  },
  "Digital / Tech Setup": {
    "Switch to renewable-powered web hosting": 300,
    "Clean up cloud storage (initial declutter)": 200,
    "Switch to green search engine or email provider": 100,
    "Install energy-monitoring app": 100,
    "Subscribe to carbon tracking service": 100
  },
  "Workplace or Organizational": {
    "Launch internal sustainability program": 400,
    "Establish recycling bins or compost at office": 200,
    "Conduct company carbon footprint baseline assessment": 400,
    "Adopt sustainability policy or goals": 400
  },
  "Education & Community": {
    "Complete sustainability course or certification": 200,
    "Attend environmental leadership training": 200,
    "Start a local sustainability group or club": 300,
    "Sign climate pledge": 100,
    "Launch advocacy campaign": 300,
  }
};

module.exports = { repeatableSustainableActions, oneTimeSustainableActions };