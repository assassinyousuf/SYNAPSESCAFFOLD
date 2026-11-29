import {
  FlashcardItem,
  RetrievalQuestion,
  ScaffoldState,
  Sprint,
  StudyMaterial,
} from "./types";

export const DEFAULT_MATERIALS: StudyMaterial[] = [
  {
    id: "mat_net_ch3",
    title: "Computer Networking: Transport Layer & TCP (Chapter 3)",
    filename: "CS301_Transport_Layer_Ch3.pdf",
    fileType: "pdf",
    pageCount: 17,
    chunkCount: 28,
    uploadedAt: "Sample Course Material",
    headings: [
      "3.1 IP Addressing & Port Multiplexing (pp. 42–43)",
      "3.2 UDP vs. TCP Transport Guarantees (pp. 44–46)",
      "3.3 TCP Three-Way Handshake & ISN Sync (pp. 47–49)",
      "3.4 Flow Control & Sliding Window (pp. 50–52)",
      "3.5 Subnetting & CIDR Prefix Masks (pp. 53–55)",
      "3.6 TCP Congestion Control — AIMD (pp. 56–58)",
    ],
  },
  {
    id: "mat_os_ch5",
    title: "Operating Systems: Concurrency & Deadlocks (Chapter 5)",
    filename: "CS321_Concurrency_Deadlocks_Ch5.pdf",
    fileType: "pdf",
    pageCount: 14,
    chunkCount: 22,
    uploadedAt: "Sample Course Material",
    headings: [
      "5.1 Race Conditions & Mutual Exclusion (pp. 101–103)",
      "5.2 Counting Semaphores & Mutex Locks (pp. 104–107)",
      "5.3 Coffman Deadlock Conditions (pp. 108–111)",
      "5.4 Deadlock Avoidance & Banker's Check (pp. 112–114)",
    ],
  },
];

export const INITIAL_STATE: ScaffoldState = {
  settings: {
    displayName: "Ariyan (Synthetic Demo Profile)",
    sprintDurationMin: 15,
    breakdownLevel: "fine",
    initiationSupport: "guided",
    explanationStyle: "example-heavy",
    recallFormat: "quiz",
    reminderIntensity: "gentle",
    focusSoundsEnabled: false,
    preferredSoundType: "none",
    onboardingCompleted: false,
  },
  activeMaterialId: "mat_net_ch3",
  materials: DEFAULT_MATERIALS,
  nodes: [
    {
      id: "n1",
      position: 1,
      title: "IP Addressing & Port Multiplexing",
      description: "How 16-bit port numbers demultiplex packets to host processes.",
      sourcePages: "pp. 42–43",
      difficulty: 1,
      prerequisites: [],
      status: "mastered",
      masteryScore: 0.92,
      attemptCount: 1,
    },
    {
      id: "n2",
      position: 2,
      title: "UDP vs. TCP Transport Guarantees",
      description: "Trade-offs between connectionless datagrams and reliable byte streams.",
      sourcePages: "pp. 44–46",
      difficulty: 2,
      prerequisites: ["n1"],
      status: "mastered",
      masteryScore: 0.86,
      attemptCount: 1,
    },
    {
      id: "n3",
      position: 3,
      title: "TCP Three-Way Handshake (SYN, SYN-ACK, ACK)",
      description: "Connection setup and Initial Sequence Number (ISN) synchronization.",
      sourcePages: "pp. 47–49",
      difficulty: 3,
      prerequisites: ["n2"],
      status: "ready",
      masteryScore: 0,
      attemptCount: 0,
    },
    {
      id: "n4",
      position: 4,
      title: "Flow Control & Sliding Window",
      description: "Preventing receiver buffer overflow using advertised rwnd values.",
      sourcePages: "pp. 50–52",
      difficulty: 3,
      prerequisites: ["n3"],
      status: "locked",
      masteryScore: 0,
      attemptCount: 0,
    },
    {
      id: "n5",
      position: 5,
      title: "Subnetting & CIDR Prefix Masks",
      description: "Partitioning IPv4 address blocks with variable-length subnet masks.",
      sourcePages: "pp. 53–55",
      difficulty: 4,
      prerequisites: ["n3"],
      status: "locked",
      masteryScore: 0,
      attemptCount: 0,
    },
    {
      id: "n6",
      position: 6,
      title: "TCP Congestion Control (AIMD)",
      description: "Slow start, congestion avoidance, and multiplicative decrease.",
      sourcePages: "pp. 56–58",
      difficulty: 5,
      prerequisites: ["n4", "n5"],
      status: "locked",
      masteryScore: 0,
      attemptCount: 0,
    },
  ],
  sprints: [
    {
      id: "sp_n3_handshake",
      nodeId: "n3",
      title: "Trace the TCP Three-Way Handshake & Sequence Sync",
      sprintKind: "standard",
      objective:
        "Trace how SYN, SYN-ACK, and ACK synchronize Initial Sequence Numbers (ISN) before data bytes flow.",
      whyItMatters:
        "Without synchronized starting sequence numbers, neither endpoint can tell fresh data apart from delayed segments from prior connections.",
      estimatedMin: 15,
      completionCondition:
        "You can write down all three segment flags and compute the exact acknowledgment number (seq + 1) without checking your notes.",
      steps: [
        {
          id: "st1",
          action: "Read Section 3.3 (pp. 47–48) focusing on the state transition diagram.",
          done: false,
        },
        {
          id: "st2",
          action: "Sketch the 3 arrows on paper: Client SYN(seq=x) -> Server SYN-ACK(seq=y, ack=x+1) -> Client ACK(ack=y+1).",
          done: false,
        },
        {
          id: "st3",
          action: "Check why the SYN flag consumes 1 virtual sequence byte even with 0 payload.",
          done: false,
        },
      ],
      sourceRefs: [
        {
          chunkId: "chk_47_1",
          page: "p. 47",
          section: "3.3 Connection Establishment",
          excerpt:
            "In step 1, the client sends a segment with the SYN flag set to 1 and selects a random Initial Sequence Number (client_isn = x). No application payload is carried in this segment.",
        },
        {
          chunkId: "chk_48_2",
          page: "p. 48",
          section: "3.3 Server SYN-ACK & Client ACK",
          excerpt:
            "Upon receiving SYN, the server allocates buffers, picks its own Initial Sequence Number (server_isn = y), and replies with SYN=1, ACK=1, seq=y, and acknowledgment number ack = x + 1. The client completes setup by sending ACK=1 with ack = y + 1.",
        },
      ],
      explanatoryContext:
        "Explanatory analogy (outside uploaded material): Think of two engineers mailing numbered pages—before sending Chapter 1, both announce their starting page index and verify receipt of index + 1.",
      status: "pending",
    },
    {
      id: "sp_n4_flow",
      nodeId: "n4",
      title: "Map Receiver Window (rwnd) in Flow Control",
      sprintKind: "standard",
      objective:
        "Calculate the maximum unacknowledged bytes a sender may transmit given rwnd and LastByteSent.",
      whyItMatters:
        "Prevents fast senders from overflowing a slow receiver's socket buffer.",
      estimatedMin: 15,
      completionCondition:
        "You can solve LastByteSent - LastByteAcked <= rwnd for a sample buffer size.",
      steps: [
        {
          id: "st4_1",
          action: "Read Section 3.4 (pp. 50–51) on the receive buffer formula.",
          done: false,
        },
        {
          id: "st4_2",
          action: "Work through the 4 KB buffer example with 1 KB unread bytes.",
          done: false,
        },
        {
          id: "st4_3",
          action: "Identify what happens when rwnd reaches 0 (zero-window probes).",
          done: false,
        },
      ],
      sourceRefs: [
        {
          chunkId: "chk_50_1",
          page: "p. 50",
          section: "3.4 Flow Control",
          excerpt:
            "The receiver advertises spare buffer room via the rwnd header field: rwnd = RcvBuffer - [LastByteRcvd - LastByteRead]. The sender limits unacknowledged in-flight bytes to at most rwnd.",
        },
      ],
      explanatoryContext:
        "Explanatory context (outside uploaded material): rwnd protects the single receiving computer; congestion control (later) protects the shared network links in between.",
      status: "pending",
    },
  ],
  activeSprintId: "sp_n3_handshake",
  latestEvaluation: null,
  adaptationHistory: [
    {
      id: "ad_init",
      timestamp: "Session baseline",
      triggerType: "mastery_achieved",
      nodeTitle: "UDP vs. TCP Transport Guarantees",
      beforeSummary: "Sprint duration 15 min, Fine breakdown",
      afterSummary: "Unlocked Node 3: TCP Three-Way Handshake",
      visibleReason:
        "Scored 86% on transport trade-off retrieval; prerequisite satisfied to enter TCP connection setup.",
    },
  ],
  completedSprintCount: 2,
};

export const CORRECTIVE_ISN_SPRINT: Sprint = {
  id: "sp_n3_corrective_isn",
  nodeId: "n3",
  title: "Corrective Sprint: Initial Sequence Number (ISN) Synchronization",
  sprintKind: "corrective",
  objective:
    "Master the single rule behind SYN-ACK and ACK numbering: ack = received_seq + 1.",
  whyItMatters:
    "Your previous retrieval skipped sequence number increments or misidentified when the handshake finishes. Focusing on just this mechanism takes 8 minutes and clears the blocker.",
  estimatedMin: 8,
  completionCondition:
    "Given Client seq = 500 and Server seq = 900, you can state both acknowledgment numbers without prompts.",
  steps: [
    {
      id: "cst1",
      action:
        "Re-read the 2-sentence rule on p. 48: SYN consumes 1 sequence space unit, so SYN-ACK replies with ack = x + 1 and picks server_isn = y.",
      done: false,
    },
    {
      id: "cst2",
      action:
        "Trace this concrete numeric pair aloud: Client SYN(seq=500) -> Server SYN-ACK(seq=900, ack=501) -> Client ACK(seq=501, ack=901).",
      done: false,
    },
  ],
  sourceRefs: [
    {
      chunkId: "chk_48_2",
      page: "p. 48",
      section: "3.3 Server SYN-ACK & Client ACK",
      excerpt:
        "Upon receiving SYN, the server allocates buffers, picks its own Initial Sequence Number (server_isn = y), and replies with SYN=1, ACK=1, seq=y, and acknowledgment number ack = x + 1. The client completes setup by sending ACK=1 with ack = y + 1.",
    },
  ],
  explanatoryContext:
    "Worked example (outside uploaded file): Think of SYN as a ticket stamped #500. Saying 'I got ticket #500 and I am ready for byte #501' is why ack = 500 + 1.",
  status: "pending",
};

export const RETRIEVAL_QUESTIONS: Record<string, RetrievalQuestion[]> = {
  n3: [
    {
      id: "q_isn_handshake",
      prompt:
        "Suppose a client opens a TCP connection with Initial Sequence Number (seq = 500) and the server picks seq = 900. Explain what happens in all three steps, including the exact flags and acknowledgment numbers.",
      hint: "Remember that a SYN segment consumes 1 sequence number even though it carries 0 payload bytes (p. 48).",
      expectedKeywords: ["syn", "syn-ack", "ack", "501", "901", "sequence", "isn", "increment", "+ 1", "+1"],
      rubricPoints: [
        "Client sends SYN with seq = 500 to initiate setup",
        "Server replies with SYN-ACK, its own ISN (seq = 900), and ack = 501 (x + 1)",
        "Client completes handshake with ACK carrying ack = 901 (y + 1)",
      ],
      sourceRef: {
        chunkId: "chk_48_2",
        page: "p. 48",
        section: "3.3 Server SYN-ACK & Client ACK",
        excerpt:
          "Upon receiving SYN, the server allocates buffers, picks its own Initial Sequence Number (server_isn = y), and replies with SYN=1, ACK=1, seq=y, and acknowledgment number ack = x + 1. The client completes setup by sending ACK=1 with ack = y + 1.",
      },
    },
  ],
  n4: [
    {
      id: "q_rwnd",
      prompt:
        "Explain how a TCP receiver prevents its buffer from overflowing during fast transmission, referencing rwnd.",
      hint: "Check the formula relating RcvBuffer, LastByteRcvd, and LastByteRead on p. 50.",
      expectedKeywords: ["rwnd", "buffer", "unacknowledged", "receive", "lastbytercvd", "lastbyteread", "window"],
      rubricPoints: [
        "Receiver advertises remaining buffer space in the rwnd header field",
        "Sender keeps unacknowledged bytes <= rwnd",
      ],
      sourceRef: {
        chunkId: "chk_50_1",
        page: "p. 50",
        section: "3.4 Flow Control",
        excerpt:
          "The receiver advertises spare buffer room via the rwnd header field: rwnd = RcvBuffer - [LastByteRcvd - LastByteRead].",
      },
    },
  ],
};

export const RETRIEVAL_FLASHCARDS: Record<string, FlashcardItem[]> = {
  n3: [
    {
      id: "fc1",
      front: "Why does the server set ack = client_isn + 1 in the SYN-ACK segment?",
      back: "Because the SYN flag consumes one unit of sequence number space, signaling the next byte index expected from the client.",
      page: "p. 48",
    },
    {
      id: "fc2",
      front: "What happens if the client drops its final ACK after receiving SYN-ACK?",
      back: "The server remains in SYN-RCVD state and cannot complete bidirectional establishment until the ACK arrives or the handshake times out.",
      page: "p. 49",
    },
    {
      id: "fc3",
      front: "Which segment allows application data to begin piggybacking if needed?",
      back: "The third segment (client ACK) already has connection parameters synchronized and can carry initial application data.",
      page: "p. 49",
    },
  ],
};
