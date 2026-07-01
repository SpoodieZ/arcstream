export type Lang = "en" | "vi";

export const t = {
  en: {
    // Header
    nav: {
      home: "Home",
      stream: "Stream",
      escrow: "Escrow",
      dashboard: "Dashboard",
    },

    // Landing — Hero
    hero: {
      badge: "Live on Arc Testnet",
      title1: "Stream USDC.",
      title2: "Pay as you earn.",
      description:
        "The first USDC payment streaming protocol on Arc. Lock funds once, stream every second. Withdraw anytime — no waiting, no invoices.",
      cta_start: "Start Streaming",
      cta_dashboard: "View Dashboard",
      stat_min: "min per second",
      stat_finality: "finality",
      stat_gas: "gas fee",
    },

    // Landing — How it works
    howItWorks: {
      label: "How it works",
      title: "Simple. Trustless. Automatic.",
      steps: [
        {
          number: "01",
          title: "Sender deposits USDC",
          description:
            "Lock USDC into a smart contract. Set the recipient, daily rate, and duration.",
        },
        {
          number: "02",
          title: "USDC streams every second",
          description:
            "The smart contract continuously unlocks USDC proportional to time elapsed. No one can interfere.",
        },
        {
          number: "03",
          title: "Recipient withdraws anytime",
          description:
            "The recipient connects their wallet and withdraws earned USDC at any time. No waiting, no invoices.",
        },
      ],
    },

    // Landing — Use cases
    useCases: {
      label: "Use Cases",
      title: "Who is it for?",
      items: [
        {
          emoji: "💻",
          title: "Freelancers",
          description: "Get paid as you work. No more chasing invoices or waiting 30 days.",
        },
        {
          emoji: "🌍",
          title: "Remote Workers",
          description: "Receive your salary daily instead of waiting until end of month.",
        },
        {
          emoji: "🏛️",
          title: "DAO Contributors",
          description: "Automatically pay contributors for ongoing work without manual approvals.",
        },
        {
          emoji: "📋",
          title: "Service Contracts",
          description: "Pay for subscriptions, retainers, or SLAs — automatically and transparently.",
        },
      ],
    },

    // Landing — Why ArcStream vs traditional
    compare: {
      label: "Why ArcStream",
      title: "Why not just use a bank or Upwork?",
      subtitle: "Same job — payments — done faster, cheaper, and without asking you to trust a middleman.",
      col_traditional: "Traditional",
      col_arcstream: "ArcStream",
      rows: [
        {
          label: "Speed",
          traditional: "Bank wire: 1–5 days. Freelance platforms hold funds 5–14 days.",
          arcstream: "Streams every second. Withdraw instantly, anytime.",
        },
        {
          label: "Fees",
          traditional: "Wire fees $15–50, PayPal 2.9%+, platforms cut 10–20%.",
          arcstream: "Near-zero gas. No platform cut, ever.",
        },
        {
          label: "Trust",
          traditional: "You trust the platform — or hope the client pays on time.",
          arcstream: "Funds are locked in the contract before work even starts.",
        },
        {
          label: "Disputes",
          traditional: "Support tickets, arbitration, can take weeks.",
          arcstream: "Client releases or refunds directly on-chain — no arbiter needed.",
        },
        {
          label: "Borders",
          traditional: "Bank account + KYC required, FX fees for cross-border.",
          arcstream: "Only a wallet needed. Pay anyone, anywhere, in USDC.",
        },
        {
          label: "Operations",
          traditional: "HR/accounting runs payroll manually every cycle.",
          arcstream: "Set once. The contract enforces itself, 24/7, no server needed.",
        },
        {
          label: "Transparency",
          traditional: "Opaque backend — you just have to trust the company.",
          arcstream: "Every transaction is on-chain and publicly verifiable.",
        },
      ],
      takeaway: "Every traditional option needs a third party to hold your trust — a bank, a platform, an HR team. ArcStream replaces that trust with code: the money is already locked, the rules are already written, and no one can change their mind halfway through.",
    },

    // Landing — Guide
    guide: {
      label: "User Guide",
      title: "Get started in 5 minutes",
      subtitle: "No blockchain experience needed. Just MetaMask and a few clicks.",
      steps: [
        {
          title: "Step 1 — Install MetaMask",
          body: "Download MetaMask at metamask.io (Chrome/Firefox extension or mobile app). Create a new wallet and save your 12-word seed phrase somewhere safe. Never share it with anyone.",
          link: "metamask.io",
          linkHref: "https://metamask.io",
        },
        {
          title: "Step 2 — Add Arc Testnet to MetaMask",
          body: "Open MetaMask → Settings → Networks → Add Network → Add Manually, then enter the details below. Or just click Connect Wallet in the top-right corner of this app — it will prompt you automatically.",
          network: {
            name: "Arc Testnet",
            rpc: "https://rpc.testnet.arc.network",
            chainId: "5042002",
            symbol: "USDC",
            explorer: "https://testnet.arcscan.app",
          },
        },
        {
          title: "Step 3 — Get free testnet USDC",
          body: "Visit faucet.circle.com, connect your wallet, select Arc Testnet, and click Request. You'll receive free test USDC instantly. This USDC has no real value — it's only for testing.",
          link: "faucet.circle.com",
          linkHref: "https://faucet.circle.com",
        },
        {
          title: "Step 4 — Create a payment stream (sender)",
          body: "Click Create Stream in the menu. Fill in the recipient address, USDC per day, and duration in days. Click Approve USDC → Create Stream. Done. The USDC is now locked in the contract and streaming every second. You can cancel at any time to get back the unstreamed portion.",
          warning: "⚠️ Funds are locked in the smart contract. You can cancel anytime to recover the unstreamed USDC.",
        },
        {
          title: "Step 5 — Withdraw USDC (recipient)",
          body: "Go to Dashboard → Receiving tab. You'll see your balance growing in real-time (updates every second). Click Withdraw USDC whenever you want to claim your earned amount.",
          success: "✓ No permission needed from the sender. No invoices. No middlemen.",
        },
      ],
    },

    // Landing — CTA section
    ctaSection: {
      title: "Ready to stream?",
      subtitle: "Deploy is free on Arc Testnet. Get test USDC from the faucet and start in minutes.",
      button: "Create Your First Stream",
    },

    // Create page
    create: {
      label: "New Stream",
      title: "Create a payment stream",
      subtitle: "Lock USDC once. It streams automatically every second.",
      balance_label: "Your USDC balance",
      connect_title: "Connect your wallet",
      connect_subtitle: "You need MetaMask connected to Arc Testnet to create a stream.",
      form: {
        recipient_label: "Recipient Wallet Address",
        recipient_placeholder: "0x...",
        recipient_error_prefix: "Must start with 0x",
        recipient_error_length: "Address must be 42 characters",
        rate_label: "Stream Rate (USDC per day)",
        rate_unit: "USDC",
        rate_hint: "≈ {rate} USDC/second",
        duration_label: "Duration (days)",
        duration_unit: "days",
        summary: {
          total: "Total USDC to lock",
          rate: "Recipient earns",
          rate_unit: "USDC / day",
          ends: "Stream ends",
          insufficient: "Insufficient USDC. Need {need}, have {have}.",
        },
        approve_btn: "Step 1: Approve {amount} USDC",
        create_btn: "Step 2: Create Stream",
        confirming_wallet: "Confirm in wallet…",
        approving: "Approving…",
        creating: "Creating stream…",
        note: "You can cancel the stream anytime and get back the unstreamed USDC.",
      },
      success: {
        title: "Stream Created!",
        subtitle: "USDC is now streaming to",
        rate: "Rate",
        rate_unit: "USDC / day",
        duration: "Duration",
        duration_unit: "days",
        total: "Total locked",
        explorer: "View on ArcScan",
        create_another: "Create Another",
        dashboard: "View Dashboard",
      },
    },


    // StreamCard
    streamCard: {
      status_live: "Live",
      status_completed: "Completed",
      status_cancelled: "Cancelled",
      from: "From",
      to: "To",
      total: "total USDC",
      available: "Available to withdraw",
      per_day: "USDC / day",
      streaming_at: "Streaming at",
      streamed: "Streamed so far",
      withdraw_btn: "Withdraw USDC",
      withdrawing: "Withdrawing…",
      cancel_btn: "Cancel Stream",
      cancelling: "Cancelling…",
    },

    // Footer
    // Payment mode chooser (landing)
    modes: {
      label: "Two payment modes",
      title: "Choose how you want to pay",
      stream: {
        badge: "Time-based",
        title: "Stream",
        tagline: "Pay every second, automatically",
        best_for: "Best for",
        items: ["Monthly salary", "Ongoing retainers", "Remote worker pay", "Subscription services"],
        cta: "Create Stream",
        not_for: "Not ideal for project-based work",
      },
      escrow: {
        badge: "Milestone-based",
        title: "Escrow",
        tagline: "Lock funds, release when done",
        best_for: "Best for",
        items: ["Freelance projects", "Fixed deliverables", "One-time payments", "\"Done = paid\" work"],
        cta: "Create Escrow",
        not_for: "Not ideal for hourly/ongoing work",
      },
    },

    // Escrow create page
    escrow: {
      label: "New Escrow",
      title: "Create a payment escrow",
      subtitle: "Lock USDC now. Release it when work is done.",
      balance_label: "Your USDC balance",
      connect_title: "Connect your wallet",
      connect_subtitle: "You need MetaMask connected to Arc Testnet to create an escrow.",
      form: {
        freelancer_label: "Freelancer Wallet Address",
        freelancer_placeholder: "0x...",
        freelancer_error_prefix: "Must start with 0x",
        freelancer_error_length: "Address must be 42 characters",
        freelancer_error_self: "❌ Cannot escrow to your own address",
        description_label: "Job Description",
        description_placeholder: "e.g. Design landing page for my startup",
        amount_label: "Payment Amount (USDC)",
        amount_unit: "USDC",
        insufficient: "Insufficient USDC. Need {need}, have {have}.",
        approve_btn: "Step 1: Approve {amount} USDC",
        create_btn: "Step 2: Lock into Escrow",
        confirming_wallet: "Confirm in wallet…",
        approving: "Approving…",
        creating: "Creating escrow…",
        note: "You can cancel and get a full refund anytime before releasing payment.",
      },
      success: {
        title: "Escrow Created!",
        subtitle: "USDC is locked and waiting for",
        amount: "Amount locked",
        job: "Job",
        explorer: "View on ArcScan",
        create_another: "Create Another",
        dashboard: "View Dashboard",
      },
    },

    // Dashboard
    dashboard: {
      label: "Dashboard",
      title: "Your Payments",
      mode_stream: "Streams",
      mode_escrow: "Escrow",
      new_stream: "+ New Stream",
      new_escrow: "+ New Escrow",
      tab_sending: "Sending",
      tab_receiving: "Receiving",
      tab_as_client: "As Client",
      tab_as_freelancer: "As Freelancer",
      connect_title: "Connect to view payments",
      connect_subtitle: "Connect your wallet to see your streams and escrows.",
      empty_sending_title: "No streams yet",
      empty_sending_desc: "Create a stream to start paying someone in real-time.",
      empty_receiving_title: "No streams yet",
      empty_receiving_desc: "When someone streams USDC to you, it'll appear here.",
      empty_client_title: "No escrows yet",
      empty_client_desc: "Create an escrow to safely pay for project work.",
      empty_freelancer_title: "No escrows yet",
      empty_freelancer_desc: "When a client creates an escrow for you, it'll appear here.",
      create_stream_btn: "Create Stream",
      create_escrow_btn: "Create Escrow",
    },

    // EscrowCard
    escrowCard: {
      status_active: "Awaiting Release",
      status_released: "Released",
      status_refunded: "Refunded",
      client: "Client",
      freelancer: "Freelancer",
      created: "Created",
      locked: "Locked",
      release_btn: "✓ Release Payment",
      releasing: "Releasing…",
      refund_btn: "Cancel & Refund",
      refunding: "Refunding…",
      freelancer_note: "Waiting for client to confirm work is done and release payment.",
      released_note: "Payment has been released to the freelancer.",
    },

    footer: {
      built: "Built on",
      by: "· USDC by Circle",
    },
  },

  vi: {
    nav: {
      home: "Trang chủ",
      stream: "Stream",
      escrow: "Escrow",
      dashboard: "Dashboard",
    },

    hero: {
      badge: "Đang chạy trên Arc Testnet",
      title1: "Stream USDC.",
      title2: "Nhận tiền theo thời gian thực.",
      description:
        "Giao thức stream thanh toán USDC đầu tiên trên Arc. Khóa tiền một lần, stream từng giây. Rút bất cứ lúc nào — không cần chờ, không cần hóa đơn.",
      cta_start: "Bắt đầu Stream",
      cta_dashboard: "Xem Dashboard",
      stat_min: "tối thiểu mỗi giây",
      stat_finality: "xác nhận",
      stat_gas: "phí gas",
    },

    howItWorks: {
      label: "Cách hoạt động",
      title: "Đơn giản. Minh bạch. Tự động.",
      steps: [
        {
          number: "01",
          title: "Người trả khóa USDC",
          description:
            "Khóa USDC vào smart contract. Thiết lập người nhận, mức thanh toán mỗi ngày và thời hạn.",
        },
        {
          number: "02",
          title: "USDC stream từng giây",
          description:
            "Smart contract liên tục mở khóa USDC theo thời gian thực. Không ai có thể can thiệp.",
        },
        {
          number: "03",
          title: "Người nhận rút bất cứ lúc nào",
          description:
            "Người nhận kết nối ví và rút USDC đã tích lũy bất kỳ lúc nào. Không chờ, không hóa đơn.",
        },
      ],
    },

    useCases: {
      label: "Ứng dụng",
      title: "Dành cho ai?",
      items: [
        {
          emoji: "💻",
          title: "Freelancer",
          description: "Nhận tiền ngay khi làm việc. Không cần gửi hóa đơn hay chờ 30 ngày.",
        },
        {
          emoji: "🌍",
          title: "Remote Worker",
          description: "Nhận lương hàng ngày thay vì chờ đến cuối tháng.",
        },
        {
          emoji: "🏛️",
          title: "DAO Contributor",
          description: "Tự động trả tiền cho contributor liên tục mà không cần phê duyệt thủ công.",
        },
        {
          emoji: "📋",
          title: "Hợp đồng dịch vụ",
          description: "Thanh toán subscription, retainer hoặc SLA — tự động và minh bạch.",
        },
      ],
    },

    compare: {
      label: "Vì sao chọn ArcStream",
      title: "Sao không dùng ngân hàng hay Upwork?",
      subtitle: "Cùng là thanh toán — nhưng nhanh hơn, rẻ hơn, và không cần tin tưởng một bên trung gian nào.",
      col_traditional: "Truyền thống",
      col_arcstream: "ArcStream",
      rows: [
        {
          label: "Tốc độ",
          traditional: "Chuyển khoản ngân hàng: 1–5 ngày. Platform freelance giữ tiền 5–14 ngày.",
          arcstream: "Stream từng giây. Rút bất cứ lúc nào, ngay lập tức.",
        },
        {
          label: "Phí",
          traditional: "Phí wire $15–50, PayPal 2.9%+, platform cắt 10–20%.",
          arcstream: "Gas gần như bằng 0. Không ai cắt %, không bao giờ.",
        },
        {
          label: "Niềm tin",
          traditional: "Phải tin platform — hoặc hy vọng client trả đúng hẹn.",
          arcstream: "Tiền đã khóa trong smart contract trước cả khi bắt đầu làm việc.",
        },
        {
          label: "Tranh chấp",
          traditional: "Gửi ticket hỗ trợ, chờ phân xử, có thể mất vài tuần.",
          arcstream: "Client tự release hoặc refund trực tiếp on-chain — không cần trọng tài.",
        },
        {
          label: "Biên giới",
          traditional: "Cần tài khoản ngân hàng, KYC, phí chuyển đổi ngoại tệ.",
          arcstream: "Chỉ cần một ví. Trả cho bất kỳ ai, ở bất kỳ đâu, bằng USDC.",
        },
        {
          label: "Vận hành",
          traditional: "HR/kế toán phải chạy payroll thủ công mỗi kỳ.",
          arcstream: "Thiết lập một lần. Contract tự thực thi 24/7, không cần server.",
        },
        {
          label: "Minh bạch",
          traditional: "Backend đóng kín — bạn chỉ có thể tin vào công ty.",
          arcstream: "Mọi giao dịch đều on-chain và ai cũng kiểm chứng được.",
        },
      ],
      takeaway: "Mọi giải pháp truyền thống đều cần một bên thứ ba giữ niềm tin hộ bạn — ngân hàng, platform, đội HR. ArcStream thay niềm tin đó bằng code: tiền đã khóa sẵn, quy tắc đã viết sẵn, và không ai có thể đổi ý giữa chừng.",
    },

    guide: {
      label: "Hướng dẫn sử dụng",
      title: "Bắt đầu trong 5 phút",
      subtitle: "Không cần kinh nghiệm blockchain. Chỉ cần MetaMask và vài click.",
      steps: [
        {
          title: "Bước 1 — Cài MetaMask",
          body: "Tải MetaMask tại metamask.io (extension Chrome/Firefox hoặc app mobile). Tạo ví mới và lưu 12 từ seed phrase ở chỗ an toàn. Không được chia sẻ seed phrase với ai.",
          link: "metamask.io",
          linkHref: "https://metamask.io",
        },
        {
          title: "Bước 2 — Thêm Arc Testnet vào MetaMask",
          body: "Mở MetaMask → Settings → Networks → Add Network → Add Manually, rồi nhập thông tin bên dưới. Hoặc nhấn Connect Wallet ở góc trên phải app này — nó sẽ tự đề nghị thêm network.",
          network: {
            name: "Arc Testnet",
            rpc: "https://rpc.testnet.arc.network",
            chainId: "5042002",
            symbol: "USDC",
            explorer: "https://testnet.arcscan.app",
          },
        },
        {
          title: "Bước 3 — Nhận USDC testnet miễn phí",
          body: "Truy cập faucet.circle.com, kết nối ví, chọn Arc Testnet và nhấn Request. Bạn sẽ nhận USDC test ngay lập tức. USDC này không có giá trị thật — chỉ dùng để test.",
          link: "faucet.circle.com",
          linkHref: "https://faucet.circle.com",
        },
        {
          title: "Bước 4 — Tạo payment stream (người trả tiền)",
          body: "Nhấn Create Stream trên menu. Điền địa chỉ ví người nhận, số USDC mỗi ngày và thời hạn. Nhấn Approve USDC → Create Stream. Xong. USDC đã được khóa trong contract và stream từng giây. Bạn có thể cancel bất cứ lúc nào để lấy lại phần chưa stream.",
          warning: "⚠️ Tiền bị khóa trong smart contract. Bạn có thể cancel bất cứ lúc nào để lấy lại phần USDC chưa stream.",
        },
        {
          title: "Bước 5 — Rút USDC (người nhận tiền)",
          body: "Vào Dashboard → tab Receiving. Bạn sẽ thấy balance tăng theo thời gian thực (cập nhật mỗi giây). Nhấn Withdraw USDC bất cứ khi nào để rút toàn bộ số tiền đã tích lũy.",
          success: "✓ Không cần xin phép người trả. Không cần hóa đơn. Không cần trung gian.",
        },
      ],
    },

    ctaSection: {
      title: "Sẵn sàng chưa?",
      subtitle: "Deploy miễn phí trên Arc Testnet. Lấy USDC test từ faucet và bắt đầu ngay.",
      button: "Tạo Stream Đầu Tiên",
    },

    create: {
      label: "Stream Mới",
      title: "Tạo payment stream",
      subtitle: "Khóa USDC một lần. Tự động stream từng giây.",
      balance_label: "Số dư USDC của bạn",
      connect_title: "Kết nối ví",
      connect_subtitle: "Bạn cần kết nối MetaMask với Arc Testnet để tạo stream.",
      form: {
        recipient_label: "Địa chỉ ví người nhận",
        recipient_placeholder: "0x...",
        recipient_error_prefix: "Phải bắt đầu bằng 0x",
        recipient_error_length: "Địa chỉ phải có đúng 42 ký tự",
        rate_label: "Tốc độ stream (USDC mỗi ngày)",
        rate_unit: "USDC",
        rate_hint: "≈ {rate} USDC/giây",
        duration_label: "Thời hạn (ngày)",
        duration_unit: "ngày",
        summary: {
          total: "Tổng USDC cần khóa",
          rate: "Người nhận kiếm được",
          rate_unit: "USDC / ngày",
          ends: "Stream kết thúc",
          insufficient: "Không đủ USDC. Cần {need}, đang có {have}.",
        },
        approve_btn: "Bước 1: Phê duyệt {amount} USDC",
        create_btn: "Bước 2: Tạo Stream",
        confirming_wallet: "Xác nhận trong ví…",
        approving: "Đang phê duyệt…",
        creating: "Đang tạo stream…",
        note: "Bạn có thể cancel stream bất cứ lúc nào và lấy lại USDC chưa stream.",
      },
      success: {
        title: "Stream đã được tạo!",
        subtitle: "USDC đang stream đến",
        rate: "Tốc độ",
        rate_unit: "USDC / ngày",
        duration: "Thời hạn",
        duration_unit: "ngày",
        total: "Tổng đã khóa",
        explorer: "Xem trên ArcScan",
        create_another: "Tạo stream khác",
        dashboard: "Xem Dashboard",
      },
    },

    streamCard: {
      status_live: "Đang chạy",
      status_completed: "Hoàn tất",
      status_cancelled: "Đã hủy",
      from: "Từ",
      to: "Đến",
      total: "tổng USDC",
      available: "Có thể rút",
      per_day: "USDC / ngày",
      streaming_at: "Tốc độ stream",
      streamed: "Đã stream",
      withdraw_btn: "Rút USDC",
      withdrawing: "Đang rút…",
      cancel_btn: "Hủy Stream",
      cancelling: "Đang hủy…",
    },

    modes: {
      label: "Hai chế độ thanh toán",
      title: "Chọn cách bạn muốn thanh toán",
      stream: {
        badge: "Theo thời gian",
        title: "Stream",
        tagline: "Thanh toán từng giây, tự động",
        best_for: "Phù hợp với",
        items: ["Lương hàng tháng", "Retainer thường xuyên", "Lương remote worker", "Dịch vụ subscription"],
        cta: "Tạo Stream",
        not_for: "Không phù hợp với công việc theo dự án",
      },
      escrow: {
        badge: "Theo kết quả",
        title: "Escrow",
        tagline: "Khóa tiền, giải ngân khi xong việc",
        best_for: "Phù hợp với",
        items: ["Freelance theo dự án", "Giao hàng cố định", "Thanh toán một lần", "\"Xong việc mới nhận tiền\""],
        cta: "Tạo Escrow",
        not_for: "Không phù hợp với công việc theo giờ",
      },
    },

    escrow: {
      label: "Escrow Mới",
      title: "Tạo payment escrow",
      subtitle: "Khóa USDC ngay bây giờ. Giải ngân khi công việc hoàn thành.",
      balance_label: "Số dư USDC của bạn",
      connect_title: "Kết nối ví",
      connect_subtitle: "Bạn cần kết nối MetaMask với Arc Testnet để tạo escrow.",
      form: {
        freelancer_label: "Địa chỉ ví Freelancer",
        freelancer_placeholder: "0x...",
        freelancer_error_prefix: "Phải bắt đầu bằng 0x",
        freelancer_error_length: "Địa chỉ phải có đúng 42 ký tự",
        freelancer_error_self: "❌ Không thể tạo escrow cho chính mình",
        description_label: "Mô tả công việc",
        description_placeholder: "Ví dụ: Thiết kế landing page cho startup của tôi",
        amount_label: "Số tiền thanh toán (USDC)",
        amount_unit: "USDC",
        insufficient: "Không đủ USDC. Cần {need}, đang có {have}.",
        approve_btn: "Bước 1: Phê duyệt {amount} USDC",
        create_btn: "Bước 2: Khóa vào Escrow",
        confirming_wallet: "Xác nhận trong ví…",
        approving: "Đang phê duyệt…",
        creating: "Đang tạo escrow…",
        note: "Bạn có thể hủy và hoàn tiền bất cứ lúc nào trước khi giải ngân.",
      },
      success: {
        title: "Escrow đã được tạo!",
        subtitle: "USDC đã khóa, đang chờ",
        amount: "Số tiền khóa",
        job: "Công việc",
        explorer: "Xem trên ArcScan",
        create_another: "Tạo escrow khác",
        dashboard: "Xem Dashboard",
      },
    },

    dashboard: {
      label: "Dashboard",
      title: "Thanh toán của bạn",
      mode_stream: "Streams",
      mode_escrow: "Escrow",
      new_stream: "+ Stream mới",
      new_escrow: "+ Escrow mới",
      tab_sending: "Đang gửi",
      tab_receiving: "Đang nhận",
      tab_as_client: "Là Client",
      tab_as_freelancer: "Là Freelancer",
      connect_title: "Kết nối ví để xem",
      connect_subtitle: "Kết nối ví để xem streams và escrows của bạn.",
      empty_sending_title: "Chưa có stream nào",
      empty_sending_desc: "Tạo stream để bắt đầu thanh toán theo thời gian thực.",
      empty_receiving_title: "Chưa có stream nào",
      empty_receiving_desc: "Khi ai đó stream USDC cho bạn, nó sẽ hiển thị ở đây.",
      empty_client_title: "Chưa có escrow nào",
      empty_client_desc: "Tạo escrow để thanh toán an toàn cho công việc dự án.",
      empty_freelancer_title: "Chưa có escrow nào",
      empty_freelancer_desc: "Khi client tạo escrow cho bạn, nó sẽ hiển thị ở đây.",
      create_stream_btn: "Tạo Stream",
      create_escrow_btn: "Tạo Escrow",
    },

    escrowCard: {
      status_active: "Chờ giải ngân",
      status_released: "Đã giải ngân",
      status_refunded: "Đã hoàn tiền",
      client: "Client",
      freelancer: "Freelancer",
      created: "Tạo lúc",
      locked: "Đã khóa",
      release_btn: "✓ Giải ngân thanh toán",
      releasing: "Đang giải ngân…",
      refund_btn: "Hủy & Hoàn tiền",
      refunding: "Đang hoàn tiền…",
      freelancer_note: "Đang chờ client xác nhận hoàn thành và giải ngân.",
      released_note: "Thanh toán đã được giải ngân cho freelancer.",
    },

    footer: {
      built: "Xây dựng trên",
      by: "· USDC bởi Circle",
    },
  },
} as const;

export type Translations = typeof t.en | typeof t.vi;
