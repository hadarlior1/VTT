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
        script: "Hello, my name is Tzafrir, and I will guide you through treatment planning and assessment committees. Treatment planning committees are multi-professional committees that help social workers make significant decisions about children at risk and their families. The committee's goal is to build a treatment plan agreed on by the family and the professionals involved.",
      },
    ],
  },
  {
    id: "1",
    title: "Opening a committee",
    steps: [
      {
        id: "1.1",
        title: "Preliminary checks",
        script: "Before opening a committee, it is recommended to check that the children brought to the discussion have a need recorded in the case, and that the case was transmitted to the ministry successfully. To open the committee, go to the client file, to the Treatment Planning Committee tab. In this tab you can search by values in the filter fields to view the committees opened for the family in the past.",
      },
      {
        id: "1.2",
        title: "Defining the data needed to open the committee",
        script: "To open a new committee, click the Open Committee button, and in the window that opens define the following. Discussion composition, with two options: Regular, where the chair, the supervisor, the case social worker, the education representative, the parents and the children sit; and Extended, where a social worker for the Procedure Law or the Youth Law also joins. Discussion type, with four types: a first discussion opens the treatment process and sets the requested treatment plan. A continuation discussion is set when, for any reason, no treatment plan was set in the committee, to make the treatment decisions. A follow-up discussion is held after 9 months, to follow up on carrying out the committee's decisions and decide how treatment continues. An emergency discussion is an accelerated committee process following a court order to treat the child. Chair: choose the chair who will manage the committee. Supervisor: every social worker defines their supervisor, who oversees the family's treatment process. When done, click Open. The screen that opens shows the whole committee process, from writing the social report, managing the committee and setting the treatment plan, to following up on the plan. The process is built into the screen in stages, shown as buttons on the side of the screen, and each stage has its own tabs. Note that you can move freely between the first three stages and their tabs, but to move to the fourth stage the report must be complete and approved.",
      },
    ],
  },
  {
    id: "2",
    title: "Stage A: General information",
    intro: "In the first stage, the social worker who opened the committee gathers general information about the family: its members, a description of the family, the assessment and the services it received.",
    steps: [
      {
        id: "2.1",
        title: "Parents and other adults",
        script: "This tab shows the parents listed in the case. Clicking the pencil button at the start of the row opens the family member's details in the case, to view or edit. You can add other adults connected to the children brought to the discussion who act as their parents or caregivers, by clicking Add Adult. In the window that opens, if the adult appears in the authority's data, search for them and add them with Add; if not, click Add Adult Not Living in the Authority, enter the required details and click Add. Note! For each adult, stand on their row and enter at the bottom of the screen whether they live in the household, and if not, where they live.",
      },
      {
        id: "2.2",
        title: "Children",
        script: "The Children tab shows the case's children, adults included. For each child brought to the discussion click Add to Discussion, and their row is highlighted. With Define Parents you must set the child's biological parents. In the In a Setting field, state which setting the child is in. With Add Child you can add to the committee a child who is in another case in the authority, or who is not known to us at all.",
      },
      {
        id: "2.3",
        title: "Family description",
        script: "In the Family Description tab you fill in four fields: family composition and structure, family relationships, financial situation, and home environment. The question mark next to each field shows the ministry's requirements, and the double arrow opens the field in a wide window with the requirements beside it. Note: enter only facts in these fields. If the supervisor has comments on what was written in a field, they click the plus button on the left and add a comment in the window that opens. To draw the social worker's attention to the comment, the supervisor can send it to them by clicking Send Comments as a Task.",
      },
      {
        id: "2.4",
        title: "Assessment",
        script: "The Assessment tab shows the concerns, meaning the needs entered in the latest approved assessment in the case. To change needs, do it through the client file, and don't forget to transmit the case. At the bottom is the Main Strengths area. It lets the social worker define which strengths the adults and children in the committee have or lack, in order to build them a tailored treatment plan. Note that at least one strength must be marked for everyone brought to the discussion.",
      },
      {
        id: "2.5",
        title: "Services given to the family",
        script: "The Services Given to the Family tab gathers in one table the services the family received in recent years, such as day centres, support services, placements and special aid entered in aid requests. Below, under Other Help Given to the Family, you can add help that is not documented in the case. In the History of Therapeutic Intervention with the Family field, document the family's treatment history in free text.",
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
        script: "In The Child and Their Functioning tab, describe the child's functioning and answer the questions below. If several children are brought to the discussion, choose each child separately in the Child's Name field at the top of the stage and fill in their details.",
      },
      {
        id: "3.2",
        title: "Parental functioning",
        script: "Fill in the functioning of the head of the family and their partner in the case towards all the children. These fields are filled in only once for all the children, not for each child separately. Note: the window at the bottom opens only if the committee has another adult who is not in the case and is defined as the biological parent of one of the children in the Children tab of the General Information stage.",
      },
      {
        id: "3.3",
        title: "Positions of the parents and child",
        script: "In the Positions of the Parents and Child tab, state at the top each parent's position on holding the discussion. Below, write the parents' position on the report's content and the child's position for each child separately, and also state whether the child's position was heard.",
      },
      {
        id: "3.4",
        title: "The social worker's detailed assessment",
        script: "In the Social Worker's Detailed Assessment field, write the social worker's summary and assessment of the family's situation, the reasons for holding a committee, and intervention proposals discussed with the family. Under Reasons for the Discussion, choose the reason or reasons. When you choose a reason, a window with the children's names opens, and you link the reason to the child or children.",
      },
      {
        id: "3.5",
        title: "The side buttons",
        script: "On the left side of the screen is the Update Information Sources button; in the window that opens, list the information sources for the discussion. Below it, the Contact Details button shows the contact details, phones, mobiles and email, of the clients entered in the case.",
      },
      {
        id: "3.6",
        title: "Sending for approval",
        script: "When general and individual information gathering is done, the social worker sends the discussion for the supervisor's approval by clicking Send Discussion for Approval. This makes an initial transmission of the report to the Ministry of Welfare and sends the supervisor a task saying the social report is ready for approval. The supervisor checks the report and approves it with Approve Report. After the supervisor approves, the chair gets a task to approve the report and set a date for the committee. Note: only after the supervisor and the chair approve the report can it be shown to the parents.",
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
        script: "After the chair approves the report, they go to the Preparing and Scheduling the Discussion stage, click Set Discussion Date at the top of the tab, fill in the date and time and confirm. The date and times then show in the fields at the top of the stage. When the chair approves the report, it is transmitted to the Ministry of Welfare again.",
      },
      {
        id: "4.2",
        title: "Preparing for the discussion",
        script: "In the Preparing for the Discussion tab, enter the discussion location and state whether an interpreter is needed. In the table of when the following actions were done, mark for each action whether and when it was done, and give the reason where relevant.",
      },
      {
        id: "4.3",
        title: "Toddlers at Risk Law",
        script: "When the child brought to the discussion is also a toddler at risk, the Toddlers at Risk committee can be held as part of the discussion. In the Toddlers at Risk Law tab, choose the child's name, mark the section of the law and the definition of the risk, and scan the required documents.",
      },
      {
        id: "4.4",
        title: "Invited family members",
        script: "In the Recommended for Invitation / Invited tab, the family members are shown at the top. For each one, mark whether they are invited, and if not, choose the reason. In the table, state the attendance confirmation status of the invitees.",
      },
      {
        id: "4.5",
        title: "Invited professionals",
        script: "At the bottom of the screen is the list of invitees, where you enter the professionals or role holders connected to the family. For each invitee you can enter an email and phone number, and send them an invitation by letter, email or text message. For these invitees too, state the attendance confirmation status.",
      },
      {
        id: "4.6",
        title: "Permanent members",
        script: "In the Permanent Members tab you define the regular invitees, such as the committee chair, the supervisor and the education representatives. Define the list the first time by clicking Add New and filling in the details separately for each professional. After that, in every committee you can choose the person you need from the list. Filling in this part is the chair's responsibility.",
      },
    ],
  },
  {
    id: "5",
    title: "Stage D: Managing the discussion",
    intro: "In the fourth stage you document the discussion itself and build the treatment plan. Entering the data in this stage is the committee chair's responsibility.",
    steps: [
      {
        id: "5.1",
        title: "The invitees",
        script: "The Invitees tab shows all the family members and professionals who were invited, and you can add people to the list yourself. For each one, state in the Took Part column whether they took part, and if not, why. Also, in the Consent to the Treatment Plan column click Choose Reason, and if there is a reservation or objection, describe it. This tab also has the Confidentiality Form, which you can print before the committee, and the Manual Report, which you can print before the committee and fill in by hand during it.",
      },
      {
        id: "5.2",
        title: "Summary of the discussion",
        script: "In the Summary of the Discussion tab, the chair writes the purpose of the meeting and the summary of the main points according to the ministry's guidelines, and below them each parent's position and the children's position. Note that if needed, the discussion can be split to document the summary separately for each parent.",
      },
      {
        id: "5.3",
        title: "The toddlers committee's decision",
        script: "If a Toddlers at Risk Law committee was held for a toddler under 3 during the discussion, record its decision in the Toddlers at Risk Law tab: choose the child's name and fill in the decision.",
      },
      {
        id: "5.4",
        title: "Goals and concerns",
        script: "In the Treatment Plan tab, choose whether to open a treatment plan; if not, explain why. If you open one, choose the cluster to open it from, individual or family, and a screen opens for entering the plan. Note that it is similar to the intervention plan in the case. At the top left are the concerns, and on the right you enter the desired outcomes and link them to the relevant family members. At the bottom is the Plan Steps table. In each row, enter the response, target date, task type, offered service, for whom and who is responsible, and link it to a goal. You can also propose alternatives so that the participants approve them already in this committee: clicking Add Alternative opens a row for the desired response. To document a response given through the court, click Court Referral Needed and document the required details in the window that opens; when done, they appear as another response in the plan's steps.",
      },
      {
        id: "5.5",
        title: "Follow-up date",
        script: "When the plan is built, state at the bottom of the screen whether any exceptional events occurred, and comments if any. Then the chair sets the follow-up date for the treatment plan. Double-clicking that field locks the plan against changes, enters a follow-up date three months ahead, sends the social worker a future task, and transmits the plan to the Ministry of Welfare.",
        warning: "After the follow-up date is set, the plan is locked against changes.",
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
        title: "Recording the steps carried out",
        script: "The Implementation Follow-up stage lists the plan's steps. The social worker opens this screen and, for each step, states whether it was done and the date, and if not, the reason. The Treatment Sheet button lets you document text about the requested response.",
      },
      {
        id: "6.2",
        title: "Follow-up summary",
        script: "Below, state whether a follow-up discussion is needed, choose the follow-up summary status, and if needed write a comment on carrying out the treatment plan.",
      },
      {
        id: "6.3",
        title: "Signatures and approval",
        script: "At the end of the follow-up the social worker signs with Social Worker Signature, and the supervisor gets a task to check and approve the follow-up with Team Leader Signature. After the supervisor approves, the chair is notified that the committee's follow-up was done, and the plan's follow-up is transmitted to the ministry.",
      },
    ],
  },
  {
    id: "7",
    title: "Possible actions",
    intro: "At the top of the screen, on its left side, there are buttons for various actions.",
    steps: [
      {
        id: "7.1",
        title: "Opening a new discussion",
        script: "Fill in the required details in the window that opens; clicking Confirm opens a new committee for the client, into which the whole social report of the current committee is copied. You can edit the details and move on easily to setting the discussion date.",
      },
      {
        id: "7.2",
        title: "Request / placement in a setting",
        script: "Choose the form you need, and in the window that opens choose the client and the form type: request, decision, order or placement update, and if needed transmit them to the Ministry of Welfare.",
      },
      {
        id: "7.3",
        title: "Existing settings",
        script: "The window that opens shows the placements linked to the current committee.",
      },
      {
        id: "7.4",
        title: "Chair approval",
        script: "The window that opens shows the chair the options: approving the report, and opening or closing the report for changes.",
      },
      {
        id: "7.5",
        title: "Treatment sheet",
        script: "You can document a treatment sheet related to the committee. Rows you enter also appear in the Treatment Sheet tab of the client file.",
      },
      {
        id: "7.6",
        title: "Deleting a committee",
        script: "Only a committee that was not transmitted to the ministry can be deleted.",
      },
      {
        id: "7.7",
        title: "Forms",
        script: "Links to various Ministry of Welfare forms related to treatment planning committees.",
      },
      {
        id: "7.8",
        title: "Closing a committee",
        script: "Here you can close a committee in which no discussion took place. Note: enter the reason for closing in free text.",
      },
      {
        id: "7.9",
        title: "Committee diary",
        script: "A calendar showing all the committees with a discussion date set. A social worker sees their own committees, and the supervisor and chair see everyone's.",
      },
      {
        id: "7.10",
        title: "New task",
        script: "You can send the professionals involved tasks related to the committee.",
      },
      {
        id: "7.11",
        title: "Training booklet",
        script: "Clicking the button opens a detailed training booklet on opening and managing the committee.",
      },
      {
        id: "7.12",
        title: "Documents",
        script: "A screen for adding all the documents related to the committee.",
      },
      {
        id: "7.13",
        title: "Reports",
        script: "During information gathering and throughout the committee process you can produce documents for printing. Click Print at the top of the page, choose the report you need in the window that opens, and then click Print. Note: in the full social report, after clicking Print you can edit the report before the final printing.",
      },
    ],
  },
  {
    id: "8",
    title: "The central committees screen",
    intro: "The central screen shows all the committees that were opened, and you can filter them by the parameters you need. It is also filtered by the user's role: a social worker sees the committees where they are the social worker, a supervisor sees their team's committees, and the chair sees all committees.",
    steps: [
      {
        id: "8.1",
        title: "Opening the committees screen",
        script: "In the welfare system's main menu, click \"ועדות תכנון טיפול\" (Treatment Planning Committees). The \"חיפוש ועדה\" (Committee Search) screen opens: the central screen of all committees.",
      },
      {
        id: "8.2",
        title: "Opening a committee",
        script: "The table shows the committees found: committee number, family, discussion type, approval status, the children brought to the discussion, and the discussion and follow-up dates. To open a committee, double-click its committee number.",
      },
      {
        id: "8.3",
        title: "The screen buttons",
        script: "At the top there are more buttons: EXCEL to export the list, Print to produce reports, Committee Diary and Training Booklet.",
        warning: "You cannot open a new committee from the central screen, only view committees that were opened.",
      },
    ],
  },
];
