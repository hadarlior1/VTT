// English text of the course. Same ids as lessons.ts; icons and highlights come from the Hebrew modules.
export interface EnStep { id: string; title: string; script: string; tip?: string; warning?: string }
export interface EnModule { id: string; title: string; intro?: string; steps: EnStep[] }

export const modulesEn: EnModule[] = [
  {
    id: "0",
    title: "Welcome",
    steps: [
      {
        id: "0.1",
        title: "Introduction",
        script: "Hello, I will guide you through treatment planning and assessment committees in the welfare system. These committees help social workers build an intervention plan for children at risk and their families. We start with the central screen of all committees, and then go through the five stages of a committee: general information gathering, individual information gathering, preparing and scheduling the discussion, managing the discussion, and implementation follow-up. You can replay an explanation or move on at any time.",
      },
    ],
  },
  {
    id: "1",
    title: "The central committees screen",
    intro: "We start with the central screen, where you see all the committees, search for one and open it.",
    steps: [
      {
        id: "1.1",
        title: "Opening the committees screen",
        script: "In the welfare system's main menu, click \"ועדות תכנון טיפול\" (Treatment Planning Committees). The \"חיפוש ועדה\" (Committee Search) screen opens: the central screen of all committees.",
      },
      {
        id: "1.2",
        title: "Filtering and searching",
        script: "At the top, in the Filter area, you can search by ID number, name, team, committee number, chair, discussion type or approval status, and by opening date, discussion date and follow-up date. The list follows your role: the case social worker sees their own committees, the team supervisor sees the team's committees, and the chair sees all committees.",
      },
      {
        id: "1.3",
        title: "Opening a committee",
        script: "The table shows the committees found: committee number, family, discussion type, approval status, the children brought to the discussion, and the discussion and follow-up dates. To open a committee, double-click its row.",
      },
      {
        id: "1.4",
        title: "The screen buttons",
        script: "At the top there are more buttons: EXCEL to export the list, Print to produce reports, Committee Diary and Training Booklet. From this screen you view committees that were already opened.",
        warning: "You cannot open a new committee from the central screen, only view committees that were opened.",
      },
      {
        id: "1.5",
        title: "The five committee stages",
        script: "Inside the committee, on the right, are the five work stages: general information gathering, individual information gathering, preparing and scheduling the discussion, managing the discussion, and implementation follow-up. The active stage is marked in yellow, and each stage has several tabs. At the top you see the committee number, the family, the discussion type, and the social worker, supervisor and chair.",
      },
    ],
  },
  {
    id: "2",
    title: "Stage A: General information",
    intro: "In the first stage you gather general information about the family: its members, a description of the family, the assessment and the services it received.",
    steps: [
      {
        id: "2.1",
        title: "Parents and other adults",
        script: "The Parents/Main Caregivers and Other Adults tab shows the parents listed in the case. The pencil button opens the family member's details to view and edit. To add an adult who acts as a parent or caregiver for the children, click \"הוסף מבוגר\" (Add Adult). For each adult, state below, under Additional Details, whether they live in the household.",
      },
      {
        id: "2.2",
        title: "Children",
        script: "The Children tab shows all the children in the case, adults included. For each child brought to the discussion click \"הוסף לדיון\" (Add to Discussion), and their row is highlighted. Remove from Discussion takes them out, and Define Parents sets each child's biological parents. Under In a Setting, state where the child is, and give the setting's details below. A child who is not in the case is added with Add Child.",
      },
      {
        id: "2.3",
        title: "Family description",
        script: "In the Family Description tab you fill in four fields: family composition and structure, family relationships, financial situation, and home environment. The question mark next to each field shows the ministry's requirements, and the double arrow opens the field in a wide window that is easy to write in. When you finish, click Save.",
      },
      {
        id: "2.4",
        title: "Assessment",
        script: "The Assessment tab shows the concerns from the family's latest approved assessment, for viewing only. To change them, go to the assessment in the client file. Below, under Main Strengths, choose each adult or child and tick the strengths they have.",
        tip: "Assessment data is changed only from the client file.",
      },
      {
        id: "2.5",
        title: "Services given to the family",
        script: "The Services Given to the Family tab lists the services and payments the family received in recent years. Below, add Other Help Given to the Family, for the parents or the children, and write the history of therapeutic intervention with the family.",
      },
      {
        id: "2.6",
        title: "Side buttons",
        script: "On the left are buttons for the information-gathering stages: Update Information Sources, Contact Details for the family members, Supervisor / Chair Comments, where all the comments on the fields are shown together, Approve Report, and Additional Comments.",
      },
    ],
  },
  {
    id: "3",
    title: "Stage B: Individual information",
    intro: "In the second stage you gather individual information about each child brought to the discussion.",
    steps: [
      {
        id: "3.1",
        title: "The child and their functioning",
        script: "In the Child's Name field at the top of the stage, choose the child. In the Child and Functioning tab, describe the child's functioning and answer the questions below, such as whether they returned from an out-of-home placement in the last year and whether the youth law is involved. Fields with an asterisk are required.",
      },
      {
        id: "3.2",
        title: "Parental functioning",
        script: "In the Parental Functioning of the Parents/Main Caregivers toward the Child tab, describe how the head of the family and their partner function toward the children, and if there is a biological parent outside the household, their functioning too.",
        tip: "These fields belong to all the children, so you fill them in only once.",
      },
      {
        id: "3.3",
        title: "Parents' and child's positions",
        script: "In the Positions of the Parents and Child tab, state at the top each parent's position on holding the discussion, for example Agrees. Below, write the parents' position on the report's content, once for all the children, and the child's position for each child separately, including whether the child's position was heard.",
      },
      {
        id: "3.4",
        title: "The social worker's detailed assessment",
        script: "In the Social Worker's Detailed Assessment tab, write the summary assessment, once for all the children. Below, under Reasons for Holding the Discussion, choose a reason in each row. Double-clicking a reason row lets you set which children it refers to.",
      },
      {
        id: "3.5",
        title: "Sending for approval",
        script: "When information gathering is done, the social worker sends the discussion for the supervisor's approval. The supervisor receives a task to check and approve the discussion, and the report is approved with the Approve Report button.",
      },
    ],
  },
  {
    id: "4",
    title: "Stage C: Preparing the discussion",
    intro: "In the third stage you prepare the discussion, set its date and decide whom to invite.",
    steps: [
      {
        id: "4.1",
        title: "The discussion date",
        script: "At the top of the stage you see the date set for the discussion and its start and end times. The date is set with the Set Discussion Date button on the left.",
      },
      {
        id: "4.2",
        title: "Preparing for the discussion",
        script: "In the Preparation tab, enter the discussion location and whether an interpreter is needed. In the table of actions, mark for each action whether and when it was done, and explain the reason where relevant.",
      },
      {
        id: "4.3",
        title: "Toddlers at risk law",
        script: "When the child brought to the discussion is also a toddler at risk, the toddlers-at-risk committee can be held as part of this discussion. In the Toddlers at Risk Law tab, choose the child's name, tick the section of the law and the risk definition, and scan the required documents.",
      },
      {
        id: "4.4",
        title: "Invited family members",
        script: "In the Recommended for Invitation / Invited tab, the family members are shown at the top. For each one, mark whether they are invited, and if not, choose the reason. For invitees you can enter an email and phone number to send them an invitation.",
      },
      {
        id: "4.5",
        title: "Invited professionals",
        script: "In the lower part, the list of invitees, you add the professionals. The treating social worker already appears, and you can add rows. An invitee from the department is added in the Add User field. The Letter button in each row produces a letter for the invitee.",
      },
      {
        id: "4.6",
        title: "Permanent members",
        script: "In the Permanent Members tab you define the regular invitees, such as the committee chair, the supervisor and the education representatives. You define the list the first time, and then choose it for every new discussion. To add a member, click Add New.",
      },
    ],
  },
  {
    id: "5",
    title: "Stage D: Managing the discussion",
    intro: "In the fourth stage you record the discussion itself and build the treatment plan. Entering the data at this stage is the committee chair's responsibility.",
    steps: [
      {
        id: "5.1",
        title: "Discussion invitees",
        script: "The Invitees tab shows all the family members and professionals who were invited. For each one, state in the Participated column whether they took part, and if not, why. In the Agreement to the Treatment Plan column click Choose Reason, and if there is a reservation or objection, describe it.",
      },
      {
        id: "5.2",
        title: "Discussion summary",
        script: "In the Discussion Summary tab, the chair writes the purpose of the meeting and the summary of the main points according to the ministry's guidelines, and below them each parent's position and the children's position.",
      },
      {
        id: "5.3",
        title: "The toddlers committee's decision",
        script: "If a toddlers-at-risk committee was held for a toddler during the discussion, record the committee's decision in the Toddlers at Risk Law tab: choose the child's name and fill in the decision.",
      },
      {
        id: "5.4",
        title: "Goals and concerns",
        script: "In the Treatment Plan tab the committee builds the plan. On the left are the concerns from the latest assessment, and the Add Concern button adds more. On the right you write the goals and whom each goal is for.",
      },
      {
        id: "5.5",
        title: "The plan's steps",
        script: "Under the plan's steps you enter, for each step, the task, target date, task type, offered service, for whom and who is responsible. When needed, Add Alternative adds an alternative to the step. If the court must be approached, click Court Referral Needed, and a task opens that appears as one of the plan's steps.",
      },
      {
        id: "5.6",
        title: "Follow-up date",
        script: "When the plan is complete, the chair sets the follow-up date for the treatment plan. Double-clicking the field locks the plan against changes and sends the social worker a future task to follow up in three months.",
        warning: "Once the follow-up date is set, the plan is locked against changes.",
      },
      {
        id: "5.7",
        title: "Opening a new discussion",
        script: "On the left are more buttons: Contact Details, Placement/Setting Request, Existing Settings and Open New Discussion. Open New Discussion opens a continuation, follow-up or emergency discussion from the current one. The data from the previous committee is carried over to the new one, and you can edit it.",
      },
    ],
  },
  {
    id: "6",
    title: "Stage E: Implementation follow-up",
    intro: "In the last stage you check that the treatment plan was actually carried out. The follow-up is the responsibility of the social worker who opened the discussion.",
    steps: [
      {
        id: "6.1",
        title: "Recording the steps",
        script: "The Implementation Follow-up stage lists the plan's steps. For each step, state whether it was done and the date, and if not, the reason. The Treatment Sheet button adds a row to the treatment sheet documenting that step.",
      },
      {
        id: "6.2",
        title: "Follow-up summary",
        script: "Below, state whether a follow-up discussion is needed, choose the follow-up summary, and write comments on carrying out the treatment plan and changes since the previous discussion.",
      },
      {
        id: "6.3",
        title: "Signatures and approval",
        script: "At the end of the follow-up the social worker signs with Social Worker Signature, and the supervisor receives a task to check and approve the follow-up with Team Leader Signature. After the supervisor approves, the chair is notified that the committee's follow-up was done. That's it, you have gone through all the committee stages!",
      },
    ],
  },
];
