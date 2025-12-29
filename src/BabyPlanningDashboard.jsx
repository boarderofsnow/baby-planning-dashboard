import React, { useState, useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Calendar, DollarSign, Baby, Briefcase, CheckSquare, Heart, Info, TrendingUp, Home, Building, Users, Clock } from 'lucide-react';

// Madison-specific data from research
const MADISON_DATA = {
  childcare: {
    centerInfant: { weekly: 400, monthly: 1600, annual: 19200 },
    centerToddler: { weekly: 380, monthly: 1520, annual: 18240 },
    homeInfant: { weekly: 325, monthly: 1300, annual: 15600 },
    homeToddler: { weekly: 300, monthly: 1200, annual: 14400 },
  },
  delivery: {
    vaginalWithInsurance: 2655,
    cesareanWithInsurance: 3214,
    vaginalTotal: 14670,
    cesareanTotal: 22000,
  },
  hospitals: [
    { 
      name: 'UnityPoint Health - Meriter', 
      births2024: 5000,
      type: 'Largest birthing center in WI',
      features: ['Baby-Friendly', 'Private Suites', 'NICU', '11 practice groups'],
      insurance: ['Quartz', 'Most major insurers']
    },
    { 
      name: 'SSM Health St. Mary\'s Hospital', 
      births2024: 1880,
      type: 'Baby-Friendly certified',
      features: ['Catholic hospital', 'Family birth suites', 'Baby-Friendly certified'],
      insurance: ['Dean', 'Most major insurers']
    }
  ],
  firstYearCosts: {
    diapers: { monthly: 86, annual: 1032 },
    formula: { monthly: 222, annual: 2664 },
    clothes: { monthly: 68, annual: 816 },
    medical: { monthly: 125, annual: 1500 },
    gear: { oneTime: 4250 },
    misc: { monthly: 75, annual: 900 }
  },
  parentalLeave: {
    uwHealth: '6 weeks paid (after July 2024)',
    pharma: '6-14 weeks typical (varies by company)',
    wisconsin: 'No state paid leave - FMLA only (12 weeks unpaid)',
    fmla: '12 weeks unpaid job-protected'
  }
};

const BabyPlanningDashboard = () => {
  const [activeTab, setActiveTab] = useState('financial');
  const [childcareType, setChildcareType] = useState('centerInfant');
  const [deliveryType, setDeliveryType] = useState('vaginal');
  const [monthsOfChildcare, setMonthsOfChildcare] = useState(9);
  const [selectedHospital, setSelectedHospital] = useState(0);
  const [budget, setBudget] = useState('moderate');

  // Financial calculations
  const financialData = useMemo(() => {
    const childcareCost = MADISON_DATA.childcare[childcareType].monthly * monthsOfChildcare;
    const deliveryCost = deliveryType === 'vaginal' 
      ? MADISON_DATA.delivery.vaginalWithInsurance 
      : MADISON_DATA.delivery.cesareanWithInsurance;
    
    const gearCost = MADISON_DATA.firstYearCosts.gear.oneTime;
    const diapersCost = MADISON_DATA.firstYearCosts.diapers.annual;
    const formulaCost = MADISON_DATA.firstYearCosts.formula.annual;
    const clothesCost = MADISON_DATA.firstYearCosts.clothes.annual;
    const medicalCost = MADISON_DATA.firstYearCosts.medical.annual;
    const miscCost = MADISON_DATA.firstYearCosts.misc.annual;

    const totalFirstYear = deliveryCost + childcareCost + gearCost + diapersCost + 
                          formulaCost + clothesCost + medicalCost + miscCost;

    return {
      breakdown: [
        { category: 'Childcare', amount: childcareCost, icon: '🏫', color: '#8B5CF6' },
        { category: 'Delivery', amount: deliveryCost, icon: '🏥', color: '#EC4899' },
        { category: 'Baby Gear', amount: gearCost, icon: '🍼', color: '#3B82F6' },
        { category: 'Diapers', amount: diapersCost, icon: '👶', color: '#10B981' },
        { category: 'Formula/Food', amount: formulaCost, icon: '🍽️', color: '#F59E0B' },
        { category: 'Clothing', amount: clothesCost, icon: '👕', color: '#6366F1' },
        { category: 'Medical', amount: medicalCost, icon: '⚕️', color: '#EF4444' },
        { category: 'Miscellaneous', amount: miscCost, icon: '📦', color: '#14B8A6' }
      ],
      total: totalFirstYear,
      monthly: Math.round(totalFirstYear / 12)
    };
  }, [childcareType, deliveryType, monthsOfChildcare]);

  // Monthly budget timeline
  const monthlyTimeline = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.map((month, idx) => {
      const baseExpenses = MADISON_DATA.firstYearCosts.diapers.monthly + 
                          MADISON_DATA.firstYearCosts.formula.monthly +
                          MADISON_DATA.firstYearCosts.clothes.monthly +
                          MADISON_DATA.firstYearCosts.medical.monthly +
                          MADISON_DATA.firstYearCosts.misc.monthly;
      
      // Add childcare starting month 4 (after 3 months leave)
      const childcare = idx >= 3 ? MADISON_DATA.childcare[childcareType].monthly : 0;
      
      // Add gear in first month
      const gear = idx === 0 ? MADISON_DATA.firstYearCosts.gear.oneTime : 0;
      
      return {
        month,
        expenses: Math.round(baseExpenses + childcare + gear)
      };
    });
  }, [childcareType]);

  // Preparation checklist by trimester
  const checklist = {
    firstTrimester: [
      { task: 'Schedule first prenatal appointment', done: false },
      { task: 'Take prenatal vitamins', done: false },
      { task: 'Review health insurance coverage', done: false },
      { task: 'Start researching childcare options in Madison', done: false },
      { task: 'Discuss parental leave with employers', done: false }
    ],
    secondTrimester: [
      { task: 'Schedule anatomy scan (18-20 weeks)', done: false },
      { task: 'Tour hospitals (Meriter & St. Mary\'s)', done: false },
      { task: 'Join Madison parent groups', done: false },
      { task: 'Start baby registry', done: false },
      { task: 'Apply to daycare waitlists (Madison daycares fill up fast!)', done: false },
      { task: 'Plan nursery setup', done: false }
    ],
    thirdTrimester: [
      { task: 'Interview pediatricians', done: false },
      { task: 'Finalize hospital choice and pre-register', done: false },
      { task: 'Pack hospital bag', done: false },
      { task: 'Install car seat', done: false },
      { task: 'Stock up on newborn essentials', done: false },
      { task: 'Confirm parental leave details', done: false },
      { task: 'Set up nursery', done: false }
    ]
  };

  const tabs = [
    { id: 'financial', label: 'Financial Planning', icon: DollarSign },
    { id: 'timeline', label: 'Timeline', icon: Calendar },
    { id: 'childcare', label: 'Childcare', icon: Building },
    { id: 'hospitals', label: 'Hospitals', icon: Heart },
    { id: 'checklist', label: 'Preparation', icon: CheckSquare },
    { id: 'leave', label: 'Parental Leave', icon: Briefcase }
  ];

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #FEF3E2 0%, #FAE8D0 50%, #F5DCC4 100%)',
      fontFamily: "'Nunito', sans-serif",
      padding: '24px'
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700;800&family=Caveat:wght@700&display=swap');
        
        * {
          box-sizing: border-box;
        }
        
        .card {
          background: white;
          border-radius: 24px;
          padding: 32px;
          box-shadow: 0 10px 40px rgba(139, 92, 246, 0.08);
          margin-bottom: 24px;
          border: 2px solid rgba(139, 92, 246, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .card:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 50px rgba(139, 92, 246, 0.12);
        }
        
        .tab-button {
          background: white;
          border: 2px solid rgba(139, 92, 246, 0.2);
          border-radius: 16px;
          padding: 14px 24px;
          margin-right: 12px;
          cursor: pointer;
          font-size: 15px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
          color: #666;
        }
        
        .tab-button:hover {
          border-color: #8B5CF6;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.15);
        }
        
        .tab-button.active {
          background: linear-gradient(135deg, #8B5CF6, #EC4899);
          color: white;
          border-color: transparent;
        }
        
        .stat-card {
          background: linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%);
          border-radius: 20px;
          padding: 28px;
          color: white;
          text-align: center;
          box-shadow: 0 8px 24px rgba(139, 92, 246, 0.25);
          transition: transform 0.3s ease;
        }
        
        .stat-card:hover {
          transform: scale(1.05);
        }
        
        .stat-number {
          font-size: 42px;
          font-weight: 800;
          margin: 12px 0;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        
        .stat-label {
          font-size: 14px;
          opacity: 0.95;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        input[type="range"] {
          width: 100%;
          height: 8px;
          border-radius: 5px;
          background: linear-gradient(to right, #8B5CF6, #EC4899);
          outline: none;
          -webkit-appearance: none;
        }
        
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: white;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(139, 92, 246, 0.4);
        }
        
        select {
          padding: 14px 20px;
          border-radius: 12px;
          border: 2px solid rgba(139, 92, 246, 0.2);
          font-size: 15px;
          font-weight: 600;
          background: white;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'Nunito', sans-serif;
        }
        
        select:hover {
          border-color: #8B5CF6;
        }
        
        select:focus {
          outline: none;
          border-color: #8B5CF6;
          box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
        }
        
        .checkbox-item {
          padding: 16px;
          border-radius: 12px;
          margin-bottom: 12px;
          background: #FAFAFA;
          border-left: 4px solid #8B5CF6;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .checkbox-item:hover {
          background: #F5F3FF;
          transform: translateX(4px);
        }
        
        .baby-emoji {
          font-size: 48px;
          animation: bounce 2s infinite;
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        .hospital-card {
          background: white;
          border-radius: 16px;
          padding: 24px;
          border: 2px solid rgba(139, 92, 246, 0.15);
          margin-bottom: 16px;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .hospital-card:hover {
          border-color: #8B5CF6;
          box-shadow: 0 8px 24px rgba(139, 92, 246, 0.15);
        }
        
        .hospital-card.selected {
          background: linear-gradient(135deg, #F5F3FF, #FDF4FF);
          border-color: #8B5CF6;
        }
        
        .badge {
          display: inline-block;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 600;
          margin-right: 8px;
          margin-bottom: 8px;
        }
        
        .badge-purple {
          background: #F5F3FF;
          color: #8B5CF6;
        }
        
        .badge-pink {
          background: #FDF2F8;
          color: #EC4899;
        }
      `}</style>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div className="baby-emoji">👶</div>
        <h1 style={{ 
          fontFamily: "'Caveat', cursive", 
          fontSize: '56px', 
          color: '#8B5CF6',
          margin: '16px 0',
          textShadow: '2px 2px 4px rgba(139, 92, 246, 0.1)'
        }}>
          Madison Baby Planning
        </h1>
        <p style={{ 
          fontSize: '18px', 
          color: '#666',
          fontWeight: 600
        }}>
          Your Complete Guide to Preparing for Baby in Madison, WI
        </p>
      </div>

      {/* Navigation Tabs */}
      <div style={{ 
        textAlign: 'center', 
        marginBottom: '32px',
        overflowX: 'auto',
        whiteSpace: 'nowrap',
        padding: '8px 0'
      }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Financial Planning Tab */}
      {activeTab === 'financial' && (
        <>
          {/* Summary Stats */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '20px',
            marginBottom: '32px'
          }}>
            <div className="stat-card">
              <div className="stat-label">First Year Total</div>
              <div className="stat-number">${financialData.total.toLocaleString()}</div>
              <div style={{ opacity: 0.9, fontSize: '14px' }}>Based on your selections</div>
            </div>
            <div className="stat-card" style={{ background: 'linear-gradient(135deg, #EC4899 0%, #F97316 100%)' }}>
              <div className="stat-label">Monthly Average</div>
              <div className="stat-number">${financialData.monthly.toLocaleString()}</div>
              <div style={{ opacity: 0.9, fontSize: '14px' }}>After initial setup</div>
            </div>
            <div className="stat-card" style={{ background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)' }}>
              <div className="stat-label">Childcare (9 mos)</div>
              <div className="stat-number">${(MADISON_DATA.childcare[childcareType].monthly * monthsOfChildcare).toLocaleString()}</div>
              <div style={{ opacity: 0.9, fontSize: '14px' }}>Largest expense</div>
            </div>
          </div>

          {/* Configuration Options */}
          <div className="card">
            <h2 style={{ marginTop: 0, color: '#8B5CF6', fontSize: '28px', fontWeight: '700' }}>
              📊 Customize Your Budget
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginTop: '24px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '10px', fontWeight: '700', color: '#333' }}>
                  Childcare Type
                </label>
                <select value={childcareType} onChange={(e) => setChildcareType(e.target.value)}>
                  <option value="centerInfant">Center - Infant (${MADISON_DATA.childcare.centerInfant.weekly}/week)</option>
                  <option value="centerToddler">Center - Toddler (${MADISON_DATA.childcare.centerToddler.weekly}/week)</option>
                  <option value="homeInfant">Home Daycare - Infant (${MADISON_DATA.childcare.homeInfant.weekly}/week)</option>
                  <option value="homeToddler">Home Daycare - Toddler (${MADISON_DATA.childcare.homeToddler.weekly}/week)</option>
                </select>
                <div style={{ fontSize: '13px', color: '#666', marginTop: '8px' }}>
                  💡 Madison average: $400/week for center infant care
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '10px', fontWeight: '700', color: '#333' }}>
                  Delivery Type
                </label>
                <select value={deliveryType} onChange={(e) => setDeliveryType(e.target.value)}>
                  <option value="vaginal">Vaginal (${MADISON_DATA.delivery.vaginalWithInsurance.toLocaleString()} out-of-pocket)</option>
                  <option value="cesarean">C-Section (${MADISON_DATA.delivery.cesareanWithInsurance.toLocaleString()} out-of-pocket)</option>
                </select>
                <div style={{ fontSize: '13px', color: '#666', marginTop: '8px' }}>
                  💡 With insurance - Wisconsin average
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '10px', fontWeight: '700', color: '#333' }}>
                  Months of Childcare: {monthsOfChildcare}
                </label>
                <input 
                  type="range" 
                  min="0" 
                  max="12" 
                  value={monthsOfChildcare} 
                  onChange={(e) => setMonthsOfChildcare(parseInt(e.target.value))}
                />
                <div style={{ fontSize: '13px', color: '#666', marginTop: '8px' }}>
                  💡 Typical: 9 months (after 3 months parental leave)
                </div>
              </div>
            </div>
          </div>

          {/* Cost Breakdown Chart */}
          <div className="card">
            <h2 style={{ marginTop: 0, color: '#8B5CF6', fontSize: '28px', fontWeight: '700' }}>
              💰 First Year Cost Breakdown
            </h2>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={financialData.breakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                <XAxis dataKey="category" tick={{ fill: '#666', fontSize: 13, fontWeight: 600 }} />
                <YAxis tick={{ fill: '#666', fontSize: 13 }} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'white', 
                    border: '2px solid #8B5CF6', 
                    borderRadius: '12px',
                    fontWeight: 600
                  }} 
                  formatter={(value) => `$${value.toLocaleString()}`}
                />
                <Bar dataKey="amount" radius={[12, 12, 0, 0]}>
                  {financialData.breakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Monthly Timeline */}
          <div className="card">
            <h2 style={{ marginTop: 0, color: '#8B5CF6', fontSize: '28px', fontWeight: '700' }}>
              📅 Monthly Expense Timeline
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                <XAxis dataKey="month" tick={{ fill: '#666', fontSize: 13, fontWeight: 600 }} />
                <YAxis tick={{ fill: '#666', fontSize: 13 }} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'white', 
                    border: '2px solid #8B5CF6', 
                    borderRadius: '12px',
                    fontWeight: 600
                  }}
                  formatter={(value) => `$${value.toLocaleString()}`}
                />
                <Line 
                  type="monotone" 
                  dataKey="expenses" 
                  stroke="#8B5CF6" 
                  strokeWidth={3}
                  dot={{ fill: '#EC4899', r: 6 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
            <div style={{ marginTop: '16px', padding: '16px', background: '#F5F3FF', borderRadius: '12px' }}>
              <strong style={{ color: '#8B5CF6' }}>💡 Note:</strong> Large spike in Month 1 includes one-time baby gear purchases (~$4,250). 
              Childcare costs begin in Month 4 after parental leave.
            </div>
          </div>
        </>
      )}

      {/* Childcare Tab */}
      {activeTab === 'childcare' && (
        <>
          <div className="card">
            <h2 style={{ marginTop: 0, color: '#8B5CF6', fontSize: '28px', fontWeight: '700' }}>
              🏫 Madison Childcare Costs
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '24px' }}>
              <div style={{ background: '#F5F3FF', padding: '24px', borderRadius: '16px' }}>
                <h3 style={{ color: '#8B5CF6', marginTop: 0 }}>Daycare Center - Infant</h3>
                <div style={{ fontSize: '32px', fontWeight: '800', color: '#333', margin: '12px 0' }}>
                  ${MADISON_DATA.childcare.centerInfant.weekly}/week
                </div>
                <div style={{ fontSize: '15px', color: '#666' }}>
                  ${MADISON_DATA.childcare.centerInfant.monthly}/month • ${MADISON_DATA.childcare.centerInfant.annual.toLocaleString()}/year
                </div>
              </div>
              
              <div style={{ background: '#FDF2F8', padding: '24px', borderRadius: '16px' }}>
                <h3 style={{ color: '#EC4899', marginTop: 0 }}>Daycare Center - Toddler</h3>
                <div style={{ fontSize: '32px', fontWeight: '800', color: '#333', margin: '12px 0' }}>
                  ${MADISON_DATA.childcare.centerToddler.weekly}/week
                </div>
                <div style={{ fontSize: '15px', color: '#666' }}>
                  ${MADISON_DATA.childcare.centerToddler.monthly}/month • ${MADISON_DATA.childcare.centerToddler.annual.toLocaleString()}/year
                </div>
              </div>
              
              <div style={{ background: '#EFF6FF', padding: '24px', borderRadius: '16px' }}>
                <h3 style={{ color: '#3B82F6', marginTop: 0 }}>Home Daycare - Infant</h3>
                <div style={{ fontSize: '32px', fontWeight: '800', color: '#333', margin: '12px 0' }}>
                  ${MADISON_DATA.childcare.homeInfant.weekly}/week
                </div>
                <div style={{ fontSize: '15px', color: '#666' }}>
                  ${MADISON_DATA.childcare.homeInfant.monthly}/month • ${MADISON_DATA.childcare.homeInfant.annual.toLocaleString()}/year
                </div>
              </div>
              
              <div style={{ background: '#ECFDF5', padding: '24px', borderRadius: '16px' }}>
                <h3 style={{ color: '#10B981', marginTop: 0 }}>Home Daycare - Toddler</h3>
                <div style={{ fontSize: '32px', fontWeight: '800', color: '#333', margin: '12px 0' }}>
                  ${MADISON_DATA.childcare.homeToddler.weekly}/week
                </div>
                <div style={{ fontSize: '15px', color: '#666' }}>
                  ${MADISON_DATA.childcare.homeToddler.monthly}/month • ${MADISON_DATA.childcare.homeToddler.annual.toLocaleString()}/year
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 style={{ marginTop: 0, color: '#8B5CF6', fontSize: '28px', fontWeight: '700' }}>
              💡 Madison Childcare Tips
            </h2>
            <div style={{ display: 'grid', gap: '16px', marginTop: '20px' }}>
              <div style={{ padding: '20px', background: '#FEF3E2', borderRadius: '12px', borderLeft: '4px solid #F59E0B' }}>
                <strong style={{ color: '#D97706' }}>⚠️ Start Early!</strong>
                <p style={{ margin: '8px 0 0 0', color: '#92400E' }}>
                  Madison daycares have long waitlists. Apply as early as possible - many families get on waitlists 
                  during the first trimester. Some centers require deposits of $25-50 per child.
                </p>
              </div>
              
              <div style={{ padding: '20px', background: '#EFF6FF', borderRadius: '12px', borderLeft: '4px solid #3B82F6' }}>
                <strong style={{ color: '#1E40AF' }}>📋 Financial Assistance</strong>
                <p style={{ margin: '8px 0 0 0', color: '#1E3A8A' }}>
                  <strong>Wisconsin Shares:</strong> For families earning ≤200% of Federal Poverty Level ($60,000/year for family of 4)<br/>
                  <strong>Madison Assistance:</strong> For Madison residents denied by Wisconsin Shares, income-based sliding scale
                </p>
              </div>
              
              <div style={{ padding: '20px', background: '#F5F3FF', borderRadius: '12px', borderLeft: '4px solid #8B5CF6' }}>
                <strong style={{ color: '#6B21A8' }}>🎓 Free 4K Program</strong>
                <p style={{ margin: '8px 0 0 0', color: '#581C87' }}>
                  Madison offers free 4-year-old kindergarten (4K) through MMSD. Children must be 4 by September 1. 
                  Many centers offer "wrap care" before/after 4K hours.
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Hospitals Tab */}
      {activeTab === 'hospitals' && (
        <>
          <div className="card">
            <h2 style={{ marginTop: 0, color: '#8B5CF6', fontSize: '28px', fontWeight: '700' }}>
              🏥 Madison Birthing Hospitals
            </h2>
            <p style={{ color: '#666', fontSize: '16px', marginTop: '12px' }}>
              Madison has two main birthing centers. Click to select your preferred hospital.
            </p>
            
            <div style={{ marginTop: '24px', display: 'grid', gap: '20px' }}>
              {MADISON_DATA.hospitals.map((hospital, idx) => (
                <div 
                  key={idx}
                  className={`hospital-card ${selectedHospital === idx ? 'selected' : ''}`}
                  onClick={() => setSelectedHospital(idx)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                    <div>
                      <h3 style={{ margin: 0, color: '#8B5CF6', fontSize: '24px', fontWeight: '700' }}>
                        {hospital.name}
                      </h3>
                      <div style={{ color: '#666', marginTop: '8px', fontWeight: 600 }}>
                        {hospital.type}
                      </div>
                    </div>
                    <div style={{ 
                      background: selectedHospital === idx ? '#8B5CF6' : '#F3F4F6', 
                      color: selectedHospital === idx ? 'white' : '#666',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontWeight: '700',
                      fontSize: '14px'
                    }}>
                      {hospital.births2024.toLocaleString()} births/year
                    </div>
                  </div>
                  
                  <div style={{ marginTop: '16px' }}>
                    <div style={{ fontWeight: '700', color: '#333', marginBottom: '10px' }}>Features:</div>
                    <div>
                      {hospital.features.map((feature, i) => (
                        <span key={i} className="badge badge-purple">{feature}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div style={{ marginTop: '16px' }}>
                    <div style={{ fontWeight: '700', color: '#333', marginBottom: '10px' }}>Insurance:</div>
                    <div>
                      {hospital.insurance.map((ins, i) => (
                        <span key={i} className="badge badge-pink">{ins}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 style={{ marginTop: 0, color: '#8B5CF6', fontSize: '28px', fontWeight: '700' }}>
              💵 Delivery Costs (With Insurance)
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '24px' }}>
              <div style={{ background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', padding: '28px', borderRadius: '16px', color: 'white' }}>
                <div style={{ fontSize: '18px', opacity: 0.95, fontWeight: '600' }}>Vaginal Delivery</div>
                <div style={{ fontSize: '42px', fontWeight: '800', margin: '12px 0' }}>
                  ${MADISON_DATA.delivery.vaginalWithInsurance.toLocaleString()}
                </div>
                <div style={{ fontSize: '14px', opacity: 0.9 }}>Average out-of-pocket</div>
                <div style={{ fontSize: '13px', opacity: 0.8, marginTop: '12px', borderTop: '1px solid rgba(255,255,255,0.3)', paddingTop: '12px' }}>
                  Total charges: ${MADISON_DATA.delivery.vaginalTotal.toLocaleString()}
                </div>
              </div>
              
              <div style={{ background: 'linear-gradient(135deg, #EC4899, #F97316)', padding: '28px', borderRadius: '16px', color: 'white' }}>
                <div style={{ fontSize: '18px', opacity: 0.95, fontWeight: '600' }}>C-Section</div>
                <div style={{ fontSize: '42px', fontWeight: '800', margin: '12px 0' }}>
                  ${MADISON_DATA.delivery.cesareanWithInsurance.toLocaleString()}
                </div>
                <div style={{ fontSize: '14px', opacity: 0.9 }}>Average out-of-pocket</div>
                <div style={{ fontSize: '13px', opacity: 0.8, marginTop: '12px', borderTop: '1px solid rgba(255,255,255,0.3)', paddingTop: '12px' }}>
                  Total charges: ${MADISON_DATA.delivery.cesareanTotal.toLocaleString()}
                </div>
              </div>
            </div>
            
            <div style={{ marginTop: '24px', padding: '20px', background: '#FEF3E2', borderRadius: '12px' }}>
              <strong style={{ color: '#D97706' }}>💡 Insurance Tips:</strong>
              <ul style={{ margin: '12px 0 0 0', paddingLeft: '20px', color: '#92400E' }}>
                <li>Costs shown are Wisconsin averages with employer insurance</li>
                <li>Your out-of-pocket maximum will cap total pregnancy costs</li>
                <li>2025 marketplace plans: $9,200 individual max (in-network)</li>
                <li>Add baby to insurance within 30 days of birth</li>
              </ul>
            </div>
          </div>
        </>
      )}

      {/* Parental Leave Tab */}
      {activeTab === 'leave' && (
        <>
          <div className="card">
            <h2 style={{ marginTop: 0, color: '#8B5CF6', fontSize: '28px', fontWeight: '700' }}>
              💼 Parental Leave in Madison
            </h2>
            
            <div style={{ display: 'grid', gap: '20px', marginTop: '24px' }}>
              <div style={{ background: 'linear-gradient(135deg, #F5F3FF, #FDF4FF)', padding: '28px', borderRadius: '16px', border: '2px solid #8B5CF6' }}>
                <h3 style={{ margin: 0, color: '#8B5CF6', fontSize: '22px' }}>
                  🏥 UW Health / UW-Madison
                </h3>
                <div style={{ fontSize: '32px', fontWeight: '800', color: '#333', margin: '12px 0' }}>
                  6 weeks PAID
                </div>
                <div style={{ color: '#666', lineHeight: 1.7 }}>
                  <strong>Effective:</strong> July 1, 2024<br/>
                  <strong>Eligibility:</strong> 6 months continuous employment<br/>
                  <strong>Use within:</strong> 12 months of birth/adoption<br/>
                  <strong>Additional:</strong> Runs concurrent with FMLA/WFMLA
                </div>
              </div>
              
              <div style={{ background: 'linear-gradient(135deg, #EFF6FF, #DBEAFE)', padding: '28px', borderRadius: '16px', border: '2px solid #3B82F6' }}>
                <h3 style={{ margin: 0, color: '#3B82F6', fontSize: '22px' }}>
                  💊 Pharmaceutical Industry
                </h3>
                <div style={{ fontSize: '32px', fontWeight: '800', color: '#333', margin: '12px 0' }}>
                  6-14 weeks
                </div>
                <div style={{ color: '#666', lineHeight: 1.7 }}>
                  <strong>Varies by company</strong><br/>
                  Many Madison pharma companies offer competitive packages:<br/>
                  • Birthing parent: 12-14 weeks typical<br/>
                  • Non-birthing parent: 6-8 weeks typical<br/>
                  <em>Check with specific employer for details</em>
                </div>
              </div>
              
              <div style={{ background: '#FEF3E2', padding: '28px', borderRadius: '16px', border: '2px solid #F59E0B' }}>
                <h3 style={{ margin: 0, color: '#D97706', fontSize: '22px' }}>
                  ⚖️ Wisconsin State Law
                </h3>
                <div style={{ fontSize: '28px', fontWeight: '800', color: '#333', margin: '12px 0' }}>
                  NO Paid Leave Mandate
                </div>
                <div style={{ color: '#666', lineHeight: 1.7 }}>
                  Wisconsin does not have state-mandated paid parental leave<br/><br/>
                  <strong>FMLA (Federal):</strong> 12 weeks unpaid, job-protected<br/>
                  <strong>WFMLA (Wisconsin):</strong> 6 weeks unpaid for birth/adoption
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 style={{ marginTop: 0, color: '#8B5CF6', fontSize: '28px', fontWeight: '700' }}>
              📋 Planning Your Leave
            </h2>
            
            <div style={{ marginTop: '20px' }}>
              <div className="checkbox-item">
                <strong>Month 6 of Pregnancy:</strong> Discuss leave plans with your manager
              </div>
              <div className="checkbox-item">
                <strong>Month 7-8:</strong> Submit formal leave request (30 days notice required for UW)
              </div>
              <div className="checkbox-item">
                <strong>Month 8:</strong> Coordinate coverage plans and knowledge transfer
              </div>
              <div className="checkbox-item">
                <strong>Before Birth:</strong> Complete all leave paperwork with HR
              </div>
              <div className="checkbox-item">
                <strong>After Birth:</strong> Add baby to health insurance within 30 days
              </div>
            </div>
            
            <div style={{ marginTop: '24px', padding: '20px', background: '#F5F3FF', borderRadius: '12px' }}>
              <strong style={{ color: '#8B5CF6' }}>💡 Dual-Career Planning:</strong>
              <p style={{ margin: '8px 0 0 0', color: '#581C87', lineHeight: 1.7 }}>
                As a physician and chemist couple, coordinate your leave strategically:<br/>
                • Overlap 2-4 weeks if possible for bonding time together<br/>
                • Stagger remaining leave to extend childcare coverage<br/>
                • Consider saving vacation/PTO to supplement paid leave<br/>
                • Discuss flexible return-to-work options with employers
              </p>
            </div>
          </div>
        </>
      )}

      {/* Timeline Tab */}
      {activeTab === 'timeline' && (
        <>
          <div className="card">
            <h2 style={{ marginTop: 0, color: '#8B5CF6', fontSize: '28px', fontWeight: '700' }}>
              📅 Pregnancy Timeline
            </h2>
            
            <div style={{ marginTop: '24px' }}>
              {/* First Trimester */}
              <div style={{ marginBottom: '32px' }}>
                <h3 style={{ 
                  background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', 
                  color: 'white',
                  padding: '16px 24px',
                  borderRadius: '12px',
                  margin: '0 0 16px 0',
                  fontSize: '22px',
                  fontWeight: '700'
                }}>
                  First Trimester (Weeks 1-12)
                </h3>
                {checklist.firstTrimester.map((item, idx) => (
                  <div key={idx} className="checkbox-item">
                    <input type="checkbox" style={{ marginRight: '12px', transform: 'scale(1.3)' }} />
                    <span style={{ fontWeight: 600 }}>{item.task}</span>
                  </div>
                ))}
              </div>
              
              {/* Second Trimester */}
              <div style={{ marginBottom: '32px' }}>
                <h3 style={{ 
                  background: 'linear-gradient(135deg, #EC4899, #F97316)', 
                  color: 'white',
                  padding: '16px 24px',
                  borderRadius: '12px',
                  margin: '0 0 16px 0',
                  fontSize: '22px',
                  fontWeight: '700'
                }}>
                  Second Trimester (Weeks 13-26)
                </h3>
                {checklist.secondTrimester.map((item, idx) => (
                  <div key={idx} className="checkbox-item">
                    <input type="checkbox" style={{ marginRight: '12px', transform: 'scale(1.3)' }} />
                    <span style={{ fontWeight: 600 }}>{item.task}</span>
                  </div>
                ))}
              </div>
              
              {/* Third Trimester */}
              <div>
                <h3 style={{ 
                  background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)', 
                  color: 'white',
                  padding: '16px 24px',
                  borderRadius: '12px',
                  margin: '0 0 16px 0',
                  fontSize: '22px',
                  fontWeight: '700'
                }}>
                  Third Trimester (Weeks 27-40)
                </h3>
                {checklist.thirdTrimester.map((item, idx) => (
                  <div key={idx} className="checkbox-item">
                    <input type="checkbox" style={{ marginRight: '12px', transform: 'scale(1.3)' }} />
                    <span style={{ fontWeight: 600 }}>{item.task}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <h2 style={{ marginTop: 0, color: '#8B5CF6', fontSize: '28px', fontWeight: '700' }}>
              🗓️ Key Appointment Timeline
            </h2>
            <div style={{ marginTop: '20px', borderLeft: '4px solid #8B5CF6', paddingLeft: '24px' }}>
              <div style={{ marginBottom: '24px' }}>
                <div style={{ fontWeight: '800', color: '#8B5CF6', fontSize: '18px' }}>Week 8-10</div>
                <div style={{ color: '#666' }}>First prenatal visit, dating ultrasound</div>
              </div>
              <div style={{ marginBottom: '24px' }}>
                <div style={{ fontWeight: '800', color: '#8B5CF6', fontSize: '18px' }}>Week 11-14</div>
                <div style={{ color: '#666' }}>NT scan, first trimester screening</div>
              </div>
              <div style={{ marginBottom: '24px' }}>
                <div style={{ fontWeight: '800', color: '#8B5CF6', fontSize: '18px' }}>Week 18-22</div>
                <div style={{ color: '#666' }}>Anatomy scan (20-week ultrasound)</div>
              </div>
              <div style={{ marginBottom: '24px' }}>
                <div style={{ fontWeight: '800', color: '#8B5CF6', fontSize: '18px' }}>Week 24-28</div>
                <div style={{ color: '#666' }}>Glucose screening test</div>
              </div>
              <div style={{ marginBottom: '24px' }}>
                <div style={{ fontWeight: '800', color: '#8B5CF6', fontSize: '18px' }}>Week 35-37</div>
                <div style={{ color: '#666' }}>Group B strep test</div>
              </div>
              <div>
                <div style={{ fontWeight: '800', color: '#8B5CF6', fontSize: '18px' }}>Week 36-40</div>
                <div style={{ color: '#666' }}>Weekly checkups</div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Checklist Tab */}
      {activeTab === 'checklist' && (
        <>
          <div className="card">
            <h2 style={{ marginTop: 0, color: '#8B5CF6', fontSize: '28px', fontWeight: '700' }}>
              ✅ Baby Gear Essentials
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '24px' }}>
              <div>
                <h3 style={{ color: '#8B5CF6', borderBottom: '2px solid #8B5CF6', paddingBottom: '12px' }}>
                  Sleep (~$800)
                </h3>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Crib ($300)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Crib mattress ($150)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Bassinet ($225)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Sleep sacks ($75)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Sheets & covers ($50)</div>
              </div>
              
              <div>
                <h3 style={{ color: '#EC4899', borderBottom: '2px solid #EC4899', paddingBottom: '12px' }}>
                  Travel (~$900)
                </h3>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Car seat ($300)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Stroller ($500)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Baby carrier ($75)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Diaper bag ($25)</div>
              </div>
              
              <div>
                <h3 style={{ color: '#3B82F6', borderBottom: '2px solid #3B82F6', paddingBottom: '12px' }}>
                  Feeding (~$400)
                </h3>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Bottles ($60)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Breast pump ($185)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> High chair ($150)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Bibs & burp cloths ($30)</div>
              </div>
              
              <div>
                <h3 style={{ color: '#10B981', borderBottom: '2px solid #10B981', paddingBottom: '12px' }}>
                  Diapering (~$250)
                </h3>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Changing table ($200)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Diaper pail ($50)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Changing pad ($30)</div>
              </div>
              
              <div>
                <h3 style={{ color: '#F59E0B', borderBottom: '2px solid #F59E0B', paddingBottom: '12px' }}>
                  Nursery (~$800)
                </h3>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Dresser ($400)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Rocking chair ($350)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Nursery decor ($50)</div>
              </div>
              
              <div>
                <h3 style={{ color: '#EF4444', borderBottom: '2px solid #EF4444', paddingBottom: '12px' }}>
                  Health (~$150)
                </h3>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Thermometer ($40)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Nasal aspirator ($20)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> Humidifier ($60)</div>
                <div className="checkbox-item"><input type="checkbox" style={{ marginRight: '10px' }} /> First aid kit ($30)</div>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 style={{ marginTop: 0, color: '#8B5CF6', fontSize: '28px', fontWeight: '700' }}>
              💰 Ways to Save
            </h2>
            <div style={{ display: 'grid', gap: '16px', marginTop: '20px' }}>
              <div style={{ padding: '20px', background: '#F5F3FF', borderRadius: '12px', borderLeft: '4px solid #8B5CF6' }}>
                <strong style={{ color: '#6B21A8' }}>🎁 Baby Registry</strong>
                <p style={{ margin: '8px 0 0 0', color: '#581C87' }}>
                  Create a registry and have family/friends help with big-ticket items. Target offers $20 gift card for every $100 spent on baby items.
                </p>
              </div>
              
              <div style={{ padding: '20px', background: '#EFF6FF', borderRadius: '12px', borderLeft: '4px solid #3B82F6' }}>
                <strong style={{ color: '#1E40AF' }}>👶 Buy Secondhand</strong>
                <p style={{ margin: '8px 0 0 0', color: '#1E3A8A' }}>
                  Madison has great options: Once Upon A Child, Facebook Marketplace, Craigslist. Babies outgrow things quickly!
                </p>
              </div>
              
              <div style={{ padding: '20px', background: '#FEF3E2', borderRadius: '12px', borderLeft: '4px solid #F59E0B' }}>
                <strong style={{ color: '#D97706' }}>📦 Buy in Bulk</strong>
                <p style={{ margin: '8px 0 0 0', color: '#92400E' }}>
                  Costco membership pays for itself with diapers, wipes, and formula. Amazon Subscribe & Save offers 15% off.
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Footer */}
      <div style={{ 
        textAlign: 'center', 
        marginTop: '48px', 
        padding: '24px',
        borderTop: '2px solid rgba(139, 92, 246, 0.2)',
        color: '#666'
      }}>
        <p style={{ fontSize: '15px', fontWeight: 600 }}>
          📍 All costs and data are specific to Madison, Wisconsin as of December 2024
        </p>
        <p style={{ fontSize: '13px', marginTop: '12px' }}>
          Sources: UW-Madison data, Madison Channel 3000, Forward Analytics, HCCI, BabyCenter 2025 survey
        </p>
      </div>
    </div>
  );
};

export default BabyPlanningDashboard;
