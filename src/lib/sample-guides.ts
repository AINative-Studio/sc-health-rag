import { GuideCategory } from "@/types";

interface SampleGuide {
  title: string;
  description: string;
  category: GuideCategory;
  content: string;
}

export const SAMPLE_GUIDES: SampleGuide[] = [
  {
    title: "Medi-Cal Health Coverage",
    description: "Eligibility, application process, and covered services for Medi-Cal in Santa Cruz County",
    category: "medi_cal",
    content: `# Medi-Cal Health Coverage

## What is Medi-Cal?

Medi-Cal is California's Medicaid program, providing free or low-cost health coverage to eligible residents. In Santa Cruz County, Medi-Cal is administered by the Human Services Department.

## Who is Eligible?

Medi-Cal eligibility is based on income, household size, and other factors:

### Income-Based Eligibility
- Adults 19-64: Up to 138% of the Federal Poverty Level (FPL)
- Children 0-18: Up to 266% FPL
- Pregnant individuals: Up to 213% FPL
- Seniors and people with disabilities: Income and asset limits apply

### Other Eligible Groups
- Former foster youth under age 26
- Refugees and certain immigrants
- People in long-term care facilities
- Breast and cervical cancer treatment program participants

## How to Apply

### Online
Apply at CoveredCA.com or BenefitsCal.com — available 24/7.

### In Person
Visit the Santa Cruz County Human Services Department:
- **Main Office**: 18 W. Beach Street, Watsonville, CA 95076
- **Santa Cruz Office**: 1020 Emeline Ave, Santa Cruz, CA 95060
- Hours: Monday-Friday, 8:00 AM - 5:00 PM

### By Phone
Call (831) 454-4100 to request an application or get help applying.

### By Mail
Download an application from dhcs.ca.gov and mail to:
Santa Cruz County Human Services Department
18 W. Beach Street, Watsonville, CA 95076

## What Documents Do I Need?

- Proof of identity (driver's license, state ID, passport)
- Proof of income (pay stubs, tax return, employer letter)
- Proof of residency in Santa Cruz County
- Social Security numbers for all household members
- Immigration documents (if applicable)

## Covered Services

Medi-Cal covers a wide range of services including:
- Doctor visits and specialist care
- Hospital stays and emergency room visits
- Prescription medications
- Mental health and substance use disorder services
- Dental care (Denti-Cal)
- Vision care
- Preventive care and screenings
- Maternity and newborn care
- Lab tests and X-rays
- Medical equipment and supplies

## Renewing Your Medi-Cal

Medi-Cal coverage must be renewed annually. You will receive a renewal packet by mail approximately 60 days before your renewal date. You can renew:
- Online at BenefitsCal.com
- By mail (return the completed renewal packet)
- By phone at (831) 454-4100
- In person at any HHS office

**Important**: Keep your contact information updated so you don't miss renewal notices.`,
  },
  {
    title: "CalFresh Food Assistance (SNAP)",
    description: "CalFresh eligibility, benefits, and application process for Santa Cruz County residents",
    category: "calfresh",
    content: `# CalFresh Food Assistance (SNAP)

## What is CalFresh?

CalFresh (formerly known as Food Stamps) is California's name for the federal Supplemental Nutrition Assistance Program (SNAP). It provides monthly food benefits on an Electronic Benefit Transfer (EBT) card to help low-income individuals and families buy nutritious food.

## Who is Eligible?

### Income Limits
CalFresh eligibility is based on gross and net income:
- Gross monthly income must be at or below 200% of the Federal Poverty Level
- Net monthly income (after deductions) must be at or below 100% FPL

### Income Examples (2024)
| Household Size | Gross Monthly Income Limit |
|---------------|---------------------------|
| 1 | $2,510 |
| 2 | $3,408 |
| 3 | $4,304 |
| 4 | $5,200 |
| 5 | $6,098 |

### Who Can Apply?
- U.S. citizens and certain legal immigrants
- Must live in Santa Cruz County
- Must meet income and resource requirements
- College students may qualify if they work 20+ hours/week or participate in work-study

## Monthly Benefit Amounts

Maximum monthly CalFresh benefits (2024):
| Household Size | Maximum Benefit |
|---------------|----------------|
| 1 | $291 |
| 2 | $535 |
| 3 | $766 |
| 4 | $973 |
| 5 | $1,155 |

Actual amounts depend on household income and deductions.

## How to Apply

### Online
Apply at BenefitsCal.com — fastest method, available 24/7.

### In Person
Visit Santa Cruz County Human Services Department:
- **Watsonville**: 18 W. Beach Street, Watsonville, CA 95076
- **Santa Cruz**: 1020 Emeline Ave, Santa Cruz, CA 95060

### By Phone
Call (831) 454-4100 for assistance.

## What Can I Buy with CalFresh?

### Eligible Items
- Fruits, vegetables, and produce
- Meat, poultry, and fish
- Dairy products
- Breads and cereals
- Snack foods
- Seeds and plants that produce food

### Not Eligible
- Alcohol and tobacco
- Vitamins and supplements
- Hot prepared foods
- Non-food items (soap, paper products, pet food)
- Restaurant meals (exceptions for elderly, disabled, and homeless recipients with Restaurant Meals Program)

## Using Your EBT Card

Your CalFresh benefits are loaded onto an EBT card each month. You can use your EBT card at:
- Grocery stores and supermarkets
- Farmers' markets (many accept EBT and offer Market Match doubling)
- Some online retailers (Amazon, Walmart)

## Reporting Changes

You must report changes in your household within 10 days:
- Income changes
- Moving to a new address
- Changes in household members
- Changes in expenses

Report online at BenefitsCal.com or call (831) 454-4100.`,
  },
  {
    title: "CalWORKs Cash Assistance",
    description: "CalWORKs program details, eligibility, and welfare-to-work requirements",
    category: "calworks",
    content: `# CalWORKs Cash Assistance

## What is CalWORKs?

CalWORKs (California Work Opportunity and Responsibility to Kids) provides temporary cash assistance and services to families with children. The program helps families meet basic needs while working toward self-sufficiency.

## Who is Eligible?

To qualify for CalWORKs, you must:
- Have a child under 19 in the home (or be pregnant)
- Meet income and resource limits
- Be a U.S. citizen or eligible immigrant
- Live in Santa Cruz County
- Cooperate with child support enforcement (if applicable)
- Participate in welfare-to-work activities (unless exempt)

### Resource Limits
- Countable resources must not exceed $10,544 for most families
- Vehicles, primary residence, and retirement accounts are generally excluded

## Cash Benefit Amounts

Monthly cash grants depend on family size, region, and income:
| Family Size | Maximum Monthly Grant (Region 1) |
|------------|----------------------------------|
| 1 adult, 1 child | $878 |
| 1 adult, 2 children | $1,084 |
| 2 adults, 2 children | $1,204 |
| 2 adults, 3 children | $1,389 |

Santa Cruz County is in Region 1 (higher cost of living area).

## How to Apply

### Online
Apply at BenefitsCal.com.

### In Person
Visit Santa Cruz County Human Services Department:
- **Watsonville**: 18 W. Beach Street, Watsonville, CA 95076
- **Santa Cruz**: 1020 Emeline Ave, Santa Cruz, CA 95060

### Required Documents
- Proof of identity for all household members
- Social Security numbers or proof of application
- Proof of income (pay stubs, self-employment records)
- Proof of resources (bank statements)
- Proof of housing costs (rent receipt, mortgage statement)
- Child's birth certificate or school records
- Immigration documents (if applicable)

## Welfare-to-Work Program

Most CalWORKs adults must participate in welfare-to-work activities including:
- Job search and job readiness classes
- Education and training programs
- Community service
- Work experience programs
- Substance abuse treatment (if needed)
- Mental health services (if needed)

### Exemptions from Work Requirements
You may be exempt if you are:
- Caring for a child under 2 years old
- Incapacitated or disabled
- Age 60 or older
- Needed in the home to care for an ill family member
- A victim of domestic violence

## Supportive Services

CalWORKs also provides:
- **Child care assistance** while working or in training
- **Transportation assistance** to get to work or appointments
- **Housing support** for homeless families
- **Domestic violence services**
- **Mental health and substance abuse services**

## Time Limits

CalWORKs has a 48-month lifetime limit on cash assistance for adults. Children continue to receive benefits regardless of the adult's time limit.`,
  },
  {
    title: "General Assistance Program",
    description: "General Assistance for single adults without children in Santa Cruz County",
    category: "general_assistance",
    content: `# General Assistance Program

## What is General Assistance?

General Assistance (GA) is a county-funded program that provides temporary cash aid to indigent adults who are not eligible for other cash assistance programs like CalWORKs or SSI.

## Who is Eligible?

To qualify for General Assistance, you must:
- Be 18 years or older
- Live in Santa Cruz County
- Not be receiving CalWORKs, SSI/SSP, or other cash assistance
- Meet income and resource limits
- Be willing to participate in work requirements (unless exempt)
- Apply for any other benefits you may be eligible for (Medi-Cal, CalFresh, SSI)
- Not be a fleeing felon

### Resource Limits
- Cash and bank accounts: Limited (varies by county policy)
- Vehicle: One vehicle may be excluded

## Benefit Amount

General Assistance provides a modest monthly cash grant. The exact amount varies based on individual circumstances and is significantly lower than CalWORKs or SSI benefits. Contact HHS at (831) 454-4100 for current benefit levels.

## How to Apply

### In Person
You must apply in person at:
- **Watsonville Office**: 18 W. Beach Street, Watsonville, CA 95076
- **Santa Cruz Office**: 1020 Emeline Ave, Santa Cruz, CA 95060

### What to Bring
- Photo identification
- Social Security card
- Proof of Santa Cruz County residency
- Proof of income and resources
- Any denial letters from other programs (SSI, CalWORKs, unemployment)

## Work Requirements

GA recipients who are able to work must:
- Actively search for employment
- Accept any reasonable job offer
- Participate in county work programs
- Attend required appointments

### Exemptions
You may be exempt from work requirements if you are:
- Physically or mentally unable to work (with medical documentation)
- Over age 65
- Actively pursuing an SSI claim

## Duration

General Assistance is intended as temporary assistance. Recipients are expected to pursue other income sources including employment, SSI, or other benefit programs.`,
  },
  {
    title: "In-Home Supportive Services (IHSS)",
    description: "IHSS program for seniors and people with disabilities in Santa Cruz County",
    category: "ihss",
    content: `# In-Home Supportive Services (IHSS)

## What is IHSS?

In-Home Supportive Services (IHSS) is a program that helps pay for services so that eligible aged, blind, or disabled individuals can remain safely in their own homes. IHSS is an alternative to out-of-home care such as nursing homes.

## Who is Eligible?

To be eligible for IHSS, you must:
- Live in Santa Cruz County
- Be 65 years or older, OR blind, OR have a disability
- Be on SSI/SSP or meet Medi-Cal income criteria
- Be able to remain safely at home with IHSS services
- Need assistance with daily living activities

## Services Provided

IHSS can provide assistance with:

### Domestic Services
- Housecleaning
- Meal preparation
- Laundry
- Shopping and errands

### Personal Care
- Bathing and grooming
- Dressing
- Bowel and bladder care
- Moving in and out of bed
- Feeding

### Other Services
- Accompaniment to medical appointments
- Protective supervision for people with cognitive impairments
- Paramedical services (as directed by a physician)
- Teaching and demonstration of tasks

## How to Apply

### By Phone
Call the Santa Cruz County IHSS program at (831) 454-4100 and ask to be connected to IHSS.

### In Person
Visit:
- **Watsonville**: 18 W. Beach Street, Watsonville, CA 95076
- **Santa Cruz**: 1020 Emeline Ave, Santa Cruz, CA 95060

### Assessment Process
1. Submit an application
2. A social worker will schedule a home visit
3. During the visit, the social worker assesses your needs
4. Based on the assessment, you are authorized for a specific number of service hours per month
5. You can hire your own provider (family member, friend, or someone new)

## Choosing a Provider

As an IHSS recipient, you are the employer of your provider. You can:
- Hire a family member (including a spouse in some cases)
- Hire a friend or neighbor
- Use the IHSS provider registry to find a caregiver
- Hire from a home care agency

### Provider Pay and Benefits
IHSS providers receive:
- Hourly wages (set by the county/state)
- Health benefits (through the IHSS Public Authority for providers working enough hours)
- Workers' compensation coverage

## Reassessments

Your IHSS hours are reassessed annually or when your needs change. You can request a reassessment at any time if your condition changes.

## Appeals

If you disagree with the number of hours authorized or a denial of services, you have the right to request a State Hearing. Call (800) 743-8525 or write to the State Hearings Division.`,
  },
  {
    title: "Reporting Abuse - Child and Elder",
    description: "How to report suspected child abuse, elder abuse, or dependent adult abuse",
    category: "adult_services",
    content: `# Reporting Abuse

## Reporting Suspected Child Abuse

### Who Should Report?
California law requires certain professionals (mandated reporters) to report suspected child abuse. However, ANYONE can make a report if they suspect a child is being abused or neglected.

### How to Report
**Santa Cruz County Child Abuse Hotline**: (831) 454-2273 (831-454-CARE)
- Available 24 hours a day, 7 days a week
- After hours calls are answered by emergency response workers
- Reports can be made anonymously

**What to Report:**
- Name and location of the child
- Nature of the suspected abuse or neglect
- Any information about the suspected abuser
- Your name and contact information (optional but helpful)

### Types of Child Abuse
- Physical abuse
- Sexual abuse
- Emotional abuse
- Neglect (failure to provide food, shelter, medical care, supervision)
- Exploitation

### What Happens After a Report?
1. The hotline worker evaluates the report
2. If it meets criteria, a social worker investigates within 24 hours (immediate response) or 10 days (non-emergency)
3. The family is assessed and services may be offered
4. In cases of immediate danger, the child may be placed in protective custody

## Reporting Suspected Elder or Dependent Adult Abuse

### Who is a "Dependent Adult"?
Any person 18-64 who has physical or mental limitations that restrict their ability to carry out normal activities or protect their rights.

### How to Report
**Adult Protective Services (APS) Hotline**: (831) 454-4100
- Available during business hours
- For emergencies after hours, call 911

### Types of Elder/Dependent Adult Abuse
- Physical abuse
- Financial abuse or exploitation
- Neglect (by a caregiver)
- Self-neglect
- Emotional or psychological abuse
- Sexual abuse
- Abandonment
- Isolation

### What APS Does
1. Evaluates the report for investigation
2. A social worker visits the alleged victim
3. Assesses safety and needs
4. Connects the individual to services (medical, legal, housing)
5. May involve law enforcement for criminal matters

### Important Information
- You do NOT need proof of abuse to make a report
- Reports can be made anonymously
- Mandated reporters are legally required to report
- Making a good-faith report protects you from liability
- It is a crime to knowingly make a false report

## Emergency Situations

If someone is in immediate danger, call 911 first.

## Additional Resources

- **National Child Abuse Hotline**: 1-800-422-4453
- **National Elder Abuse Hotline**: 1-800-677-1116
- **Santa Cruz County HHS**: (831) 454-4100
- **Legal Aid Society of Santa Cruz County**: (831) 469-3000`,
  },
  {
    title: "Santa Cruz County HHS Office Locations and Contact",
    description: "Office locations, hours, phone numbers, and how to reach HHS",
    category: "general",
    content: `# Santa Cruz County HHS Office Locations and Contact

## Main Offices

### Watsonville Office (Main)
- **Address**: 18 W. Beach Street, Watsonville, CA 95076
- **Phone**: (831) 454-4100
- **Hours**: Monday - Friday, 8:00 AM - 5:00 PM
- **Services**: All HHS programs (Medi-Cal, CalFresh, CalWORKs, GA, IHSS)

### Santa Cruz Office
- **Address**: 1020 Emeline Ave, Santa Cruz, CA 95060
- **Phone**: (831) 454-4100
- **Hours**: Monday - Friday, 8:00 AM - 5:00 PM
- **Services**: All HHS programs

## Key Phone Numbers

| Service | Phone Number |
|---------|-------------|
| General Information | (831) 454-4100 |
| Child Abuse Hotline | (831) 454-2273 (454-CARE) |
| Adult Protective Services | (831) 454-4100 |
| CalFresh/Medi-Cal Applications | (831) 454-4100 |
| CalWORKs | (831) 454-4100 |
| IHSS | (831) 454-4100 |
| Behavioral Health | (831) 454-4000 |
| Crisis Line (24/7) | (800) 952-2335 |

## Online Resources

- **BenefitsCal.com**: Apply for Medi-Cal, CalFresh, CalWORKs, and other programs online
- **CoveredCA.com**: Health insurance marketplace (includes Medi-Cal)
- **santacruzhumanservices.org**: Santa Cruz County HHS website
- **cdss.ca.gov**: California Department of Social Services

## What to Bring to Your Appointment

For any HHS appointment, bring:
- Photo ID for all adults in the household
- Social Security cards for all household members
- Proof of income (last 30 days of pay stubs, self-employment records)
- Proof of address (utility bill, lease agreement)
- Bank statements (last 30 days)
- Immigration documents (if applicable)
- Any correspondence from HHS

## Languages and Accessibility

- Services available in English and Spanish
- Interpreter services available for other languages
- TTY/TDD available for hearing impaired: (831) 454-4123
- Offices are ADA accessible
- Accommodations available upon request

## Tips for Your Visit

1. Arrive early — there may be a wait
2. Bring ALL requested documents to avoid delays
3. Keep copies of everything you submit
4. Write down your case number and worker's name
5. Ask questions if you don't understand something
6. You have the right to an interpreter at no cost`,
  },
];
