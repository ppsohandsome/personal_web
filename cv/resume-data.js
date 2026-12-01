window.RESUME_DATA = {
  profile: {
    name: "CHUNPO WU",
    role: "AI / Computer Vision Engineer",
    phones: ["+49 15252633669", "+86 13813166007"],
    email: "chunpo.wu@uni-konstanz.de",
    emails: ["chunpo.wu@uni-konstanz.de", "pphaoshuaia@gmail.com"],
    address: "Gustav-Schwab-Str 9, Konstanz, Germany, 78467",
    hometown: "Yangzhou, Jiangsu, China",
    photo: "./images/people/personal2.png",
    summary: "M.Sc. student at University of Konstanz with hands-on experience in robot perception and control, edge vision deployment, LLM fine-tuning, RAG and knowledge graphs."
  },
  skills: ["Computer Vision", "Python & JAX", "Vision-Language-Action (VLA)", "LLMs & Vision-Language Models", "Virtual Reality", "SLAM", "Autonomous Robots", "Leadership"],
  languages: ["Chinese (Native)", "English (IELTS 6.5)", "German (A2)"],
  activities: ["CyberLago hackathon challenge award", "AdventureX hackathon track third prize", "Shandong Jiaotong University debate team"],
  awards: [
    { id: "international-tuition-scholarship", title: "International Student Tuition Fee Exemption Scholarship" },
    { id: "innovation-national", title: "National College Student Innovation and Entrepreneurship Training Program project approval (2024)" },
    { id: "innovation-provincial", title: "Provincial Second Prize, College Student Innovation and Entrepreneurship Training Program (2022)" },
    { id: "lanqiao", title: "National Excellence Award, 14th Lanqiao Cup Competition" },
    { id: "huawei", title: "Provincial First Prize, Huawei Kunpeng Innovation Competition openEuler Track" },
    { id: "intelligent-tech", title: "Third Prize, Shandong College Student Intelligent Technology Application Design Competition (2022)" },
    { id: "computer-design", title: "Provincial Second Prize, Shandong College Student Computer Design Competition (2023)" },
    { id: "ai-competition", title: "Provincial Third Prize, Shandong College Student AI Competition (2023)" },
    { id: "scholarship", title: "First-Class Comprehensive Scholarship (4 times)" },
    { id: "outstanding-student", title: "Outstanding Student of the Year (3 times)" }
  ],
  education: [
    {
      id: "msc-konstanz",
      title: "M.Sc. Computer and Information Science",
      organization: "University of Konstanz",
      period: "2025 - Present",
      bullets: [
        "Focus on computer vision, deep learning, and robotics",
        "International student tuition fee exemption scholarship",
        "E-DAVID painting robot project"
      ]
    },
    {
      id: "bsc-sdjt",
      title: "B.Sc. Data Science and Big Data Technology",
      organization: "Shandong Jiaotong University",
      period: "2021 - 2025",
      bullets: [
        "GPA: 88.97/100 (Top 2/118)",
        "National Inspirational Scholarship; Jinan Scholarship; Outstanding Graduation Thesis; Shandong Outstanding Student (2025)",
        "Won national and provincial awards in the Huawei Kunpeng Innovation Competition, China International College Students' Innovation Competition, and Challenge Cup"
      ]
    }
  ],
  projects: [
    {
      id: "normacore-agent", enabled: false, bulletLimit: 3,
      title: "NormaCore Agentic Robot Control System", organization: "NormaCore CIC Hackathon Team Project", period: "11.2026",
      summary: "Built a VLA-oriented agentic control system that enables Claude to understand a task and operate a physical robot arm through reusable MCP skills.",
      stack: "VLA, Claude, MCP, Python, NormaCore Station, AprilTag, robot vision, inverse kinematics",
      result: "Delivered a working demo in which Claude completed closed-loop pickup tasks from visual observation to physical execution and verification.",
      bullets: ["Built a VLA/agent-compatible action layer that converts natural-language instructions into closed-loop observe, plan, pick and place workflows", "Designed reusable MCP robot skills with visual result verification, automatic retry and guarded execution, giving VLA agents a reliable interface to overhead and wrist cameras, NormaCore Station and inverse kinematics", "Implemented AprilTag workspace localization, nine-point placement calibration and controlled multi-view image acquisition for reliable physical operation"]
    },
    {
      id: "ai-compute-platform", enabled: false, bulletLimit: 3,
      title: "AI Compute Marketplace & Model Serving Platform", organization: "Independent Project", period: "11.2026 - Present",
      summary: "Built a unified AI compute and model-service platform spanning eight NVIDIA B300 GPUs, privately deployed models and commercial LLM APIs.",
      stack: "8× NVIDIA B300 GPU, private model deployment, inference optimization, LLM API gateway, Claude, ChatGPT",
      result: "Established one service entry point for high-performance local inference and cloud-model API access.",
      bullets: ["Built and managed a model-serving environment across 8× NVIDIA B300 GPUs, standardizing access to compute resources, model instances and inference endpoints", "Deployed and optimized offline models, improving model loading, GPU memory utilization, concurrent inference and service stability", "Built a unified LLM API gateway for Claude, ChatGPT and local models, centralizing model access, request routing and usage records"]
    },
    {
      id: "anythingmcp-sandbox", enabled: false, bulletLimit: 3,
      title: "AnythingMCP Code Mode Sandbox", organization: "Black Forest Hackathon Team Project", period: "10.2026",
      bullets: ["Built a saved-script Code Mode that executes JavaScript beside MCP connectors and returns only the aggregated result to the model", "Implemented an isolated V8 runtime with read-only defaults, tenant-aware authorization, declared tool access, limits and audit links", "Validated the system with 81 end-to-end checks and a 20-case isolation suite; benchmarked a 150,000-order workload"]
    },
    {
      id: "parcel-sorting", enabled: true, bulletLimit: 2,
      title: "China Post Intelligent Parcel Sorting System", organization: "Team Project", period: "03.2026 - Present",
      summary: "Developed a vision-guided robotic sorting cell for China Post, combining deterministic 3D grasping with VLA-ready perception and action interfaces.",
      stack: "VLA-ready action interface, Python, YOLO, Open3D, RGB-D, TCP/IP, robot I/O control",
      result: "Trialled at a Jinan postal parcel distribution site for one month.",
      bullets: ["Built a modular perception-to-action pipeline for a Nova5 robot, Orbbec depth camera and Schmalz vacuum gripper, exposing recognition, grasping and placement as VLA/agent-ready actions", "Combined YOLO and RGB-D point clouds for reliable low-level grasp execution, providing a deterministic robotics layer beneath future VLA task planning", "Integrated robot motion, vacuum I/O and a pick-and-place state machine into one operator workflow", "Added next-target preselection, duplicate filtering, failure recovery and live monitoring; trialled the system at a Jinan postal distribution site for one month"]
    },
    {
      id: "quzhou-guide", enabled: false, bulletLimit: 3,
      title: "Hangzhou Quzhou Ancient City AI Guide", organization: "Shandong Youxiangtu Intelligent Technology", period: "09.2025 - 02.2026",
      summary: "Developed an AI guide that connects scenic-site knowledge, visitor questions, location triggers and cloned-voice narration into one on-site experience.",
      stack: "LLM, RAG, voice cloning, RFID, knowledge base",
      result: "Delivered an on-site prototype supporting Chinese and English map-based narration and question answering.",
      bullets: ["Built a RAG knowledge pipeline that turns curated historical material into grounded answers and contextual explanations for visitors", "Designed audience-aware response styles for children, adults and older visitors, adapting vocabulary, information density and narration pace", "Integrated voice cloning and RFID location triggers so each physical site automatically activates the relevant conversational guide and spoken narration"]
    },
    {
      id: "railway-monitoring", enabled: true, bulletLimit: 3,
      title: "China Railway Huat Tie Intelligent Maintenance System", organization: "China Railway Huat Tie", period: "09.2023 - 08.2024",
      summary: "Developed an edge-AI maintenance platform that converts multi-camera depot video into real-time equipment status and operational alerts.",
      stack: "RTSP, NVIDIA Jetson, DeepStream, edge AI, Kafka, MQTT",
      result: "Deployed in Chongqing and the Chuzhou-Nanjing section; the Mexico deployment completed pre-delivery.",
      bullets: ["Built a production-oriented monitoring platform handling 30+ concurrent 1080p RTSP streams per site for railway maintenance operations", "Integrated Jetson hardware decoding, DeepStream inference and secondary recognition for pantographs, disconnectors, train fronts and vehicle identifiers", "Connected AI results to operational systems through Kafka and MQTT; deployed in Chongqing and the Chuzhou-Nanjing section, with Mexico pre-delivery completed"]
    },
    {
      id: "drone-inspection", enabled: true, bulletLimit: 3,
      title: "CHN Energy Railway Inspection System", organization: "CHN Energy", period: "12.2024 - 05.2025",
      summary: "Developed an intelligent railway inspection platform that turns large-scale UAV imagery into defect locations, structured findings and maintenance knowledge.",
      stack: "Qwen2.5-VL, vision-language models, image and video analysis, knowledge graphs",
      result: "Supported standardized inspection and a 100+ TB database spanning more than 50 equipment and defect categories.",
      bullets: ["Developed UAV-based small-object and defect detection covering more than 50 railway equipment and anomaly categories", "Applied Qwen2.5-VL to produce explainable defect localization and structured zero/few-shot inspection results beyond fixed detector classes", "Built an equipment-fault knowledge graph and supported a 100+ TB inspection data platform for standardized review and maintenance analysis"]
    },
    {
      id: "autonomous-drone", enabled: true, bulletLimit: 4,
      title: "Autonomous Drone Navigation & Target Tracking", organization: "Bachelor's Thesis", period: "01.2025 - 06.2025",
      summary: "Independently built vehicle tracking, dynamic obstacle avoidance and 3D reconstruction from a DJI Tello monocular RGB stream.",
      stack: "YOLOv11, AprilTag, Depth Anything v2, Sobel, MASt3R-SLAM, Tello control",
      result: "Completed end-to-end integration from video streaming and perception to flight control.",
      bullets: ["Independently developed vehicle tracking using YOLOv11, AprilTag and image-grid flight control", "Combined Depth Anything v2 and horizontal Sobel gradients for obstacle avoidance", "Integrated MASt3R-SLAM with dynamic-object masks and confidence filtering", "Built an end-to-end pipeline from Tello video streaming to perception and flight control"]
    },
    {
      id: "bearfit", enabled: true, bulletLimit: 2,
      title: "BearFit Multi-Device IMU Fitness Sensing", organization: "Personal Project", period: "09.2024 - 04.2025; later ring extension",
      bullets: ["Combined phone, Apple Watch, earbuds, and IMU ring data for body-movement sensing", "Built synchronized multi-device streaming with MQTT and FastAPI", "Designed live workout tracking and motion feedback for normal gym use"]
    },
    {
      id: "music-universe", enabled: true, bulletLimit: 2,
      title: "Music Universe", organization: "Data Visualization Project", period: "2025",
      bullets: ["Mapped one million songs into an interactive visual universe", "Used XGBoost, PCA, and UMAP for genre and structure analysis", "Explored long-term patterns in the Million Song Dataset"]
    },
    {
      id: "braindance", enabled: true, bulletLimit: 2,
      title: "Brain Dance VR", organization: "VR Interaction Project", period: "2025",
      bullets: ["Built a recorded-memory experience inspired by Cyberpunk 2077 on Quest 3 and Unity", "Integrated 3D Gaussian Splatting scenes with time scrubbing, memory replay and layered clue discovery"]
    },
    {
      id: "soarm-vision", enabled: true, bulletLimit: 2,
      title: "LeRobot SO-ARM101 Visual Interaction", organization: "Personal Project", period: "2026",
      bullets: ["Connected large-model APIs to a vision-to-robot-action interaction pipeline", "Used optical-flow tracking and simplified scene graphs to reduce full-frame uploads and visual token usage"]
    },
    {
      id: "llm-gateway", enabled: true, bulletLimit: 2,
      title: "LLM API Gateway", organization: "Personal Project", period: "02.2025 - Present",
      bullets: ["Built and operate a unified API entry point for Claude, OpenAI, DeepSeek and Kimi", "Provide ongoing model access services at https://aaccx.pw/"]
    },
    {
      id: "zilo-ring", enabled: false, bulletLimit: 3,
      title: "Zilo Ring: Micro-Gesture IMU Input", organization: "Personal Project", period: "2026",
      bullets: ["Built a low-latency Linux application that converts subtle finger motion from a BLE IMU ring into discrete input", "Mapped downward and upward micro-gestures to binary 0/1, with a rapid double gesture used to confirm and compile Morse sequences", "Implemented IMU bias correction, temporal segmentation, waveform KNN classification, rejection diagnostics, and persistent recognition logs"]
    },
    {
      id: "e-david", enabled: false, bulletLimit: 2,
      title: "E-David Painting Robot", organization: "University of Konstanz Research Project", period: "2025 - Present",
      bullets: ["Contributed to the E-David painting robot project at the University of Konstanz", "Explored the robot-painting workflow from visual input and painting-path generation to physical execution"]
    }
  ],
  experience: [
    { id: "algorithm-intern", title: "LLM Engineer", organization: "Shandong Youxiangtu Intelligent Technology", period: "09.2025 - 02.2026", bullets: ["Developed LLM fine-tuning, RAG and knowledge graphs for intelligent museum and scenic-site guides", "Supported projects for the China National Tea Museum in Hangzhou and Quzhou Ancient City"] },
    { id: "railway-engineer", title: "Algorithm Engineer", organization: "China Railway Huat Tie Engineering Design Group", period: "09.2023 - 08.2024", bullets: ["Led intelligent maintenance module development for railway depots in Mexico, Chongqing and the Chuzhou-Nanjing section", "Integrated communications, algorithms and DDC cabinets from the ground up"] },
    { id: "web-intern", title: "Web Engineer Intern", organization: "Baigong Information Technology", period: "06.2025 - 09.2025", bullets: ["Developed backend and frontend features for a construction activity monitoring platform", "Designed APIs and collaborated with engineering teams"] }
  ],
  publications: [
    {
      id: "vast-agent-analysis",
      title: "Agent Anomaly Event-Chain Analysis Framework",
      bullets: ["Developed a framework for tracing and analysing anomalous event chains in agent workflows", "Received the Award for Innovative Support for Analytical Pivoting and presented the work at an IEEE Workshop in Boston"]
    },
    {
      id: "svd-imoe",
      title: "SVD-IMOE: Pretrained Spectral Directions as Implicit Routers for Low-Rank Adaptation",
      bullets: ["ICLR 2027 submission in progress"]
    },
    {
      id: "insulator-uav",
      title: "Lightweight Insulator Defect Detection Algorithm Based on UAV Perspective",
      bullets: ["Proposed a lightweight deep learning model for insulator defect detection in UAV images", "Published in Journal of Beijing University of Aeronautics and Astronautics (2025)"]
    },
    {
      id: "mapf-wt-rbf",
      title: "Multi-agent Path Finding Based on WT-RBF Linear and Feature Enhancement",
      bullets: ["Co-authored a DHC-based MAPF method integrating CBAM, WT-RBF Linear, and conflict resolution", "Published in Journal of Nanjing University of Posts and Telecommunications (Natural Science Edition) (2026); achieved a 96.5% average success rate"]
    }
  ]
};

window.RESUME_ZH = {
  profile: {
    name: "吴春坡",
    role: "人工智能 / 计算机视觉工程师",
    address: "德国康斯坦茨 Gustav-Schwab-Str 9，78467",
    hometown: "江苏扬州",
    summary: "康斯坦茨大学硕士研究生，具备机器人感知与控制、边缘视觉部署、LLM 微调、RAG 与知识图谱实践经验。"
  },
  skills: ["计算机视觉", "Python 与 JAX", "视觉-语言-动作模型（VLA）", "大语言模型与视觉语言模型", "虚拟现实", "SLAM", "自主机器人", "团队领导力"],
  languages: ["中文（母语）", "英语（雅思 6.5）", "德语（A2）"],
  activities: ["德国 CyberLago 黑客松命题赛道奖", "杭州 AdventureX 黑客松赛道三等奖", "新国辩山东交通学院校队成员"],
  awards: [
    { id: "international-tuition-scholarship", title: "国际学生学费减免奖学金" },
    { id: "innovation-national", title: "2024 年度大学生创新创业训练计划国家级立项" },
    { id: "innovation-provincial", title: "2022 年度大学生创新创业训练计划省级二等奖" },
    { id: "lanqiao", title: "第十四届蓝桥杯大赛国家级优秀奖" },
    { id: "huawei", title: "华为鲲鹏大赛 openEuler 赛道省级一等奖" },
    { id: "intelligent-tech", title: "2022 年度山东省大学生智能技术应用设计大赛三等奖" },
    { id: "computer-design", title: "2023 年度山东省大学生计算机设计大赛省级二等奖" },
    { id: "ai-competition", title: "2023 年度山东省大学生人工智能大赛省级三等奖" },
    { id: "scholarship", title: "本科综合一等奖学金（4 次）" },
    { id: "outstanding-student", title: "本科年度优秀学生（3 次）" }
  ],
  education: [
    {
      id: "msc-konstanz",
      title: "计算机与信息科学硕士",
      organization: "康斯坦茨大学",
      period: "2025 - 至今",
      bullets: ["研究方向：计算机视觉、深度学习与机器人", "国际学生学费减免奖学金", "参与绘画机器人 E-DAVID 项目"]
    },
    {
      id: "bsc-sdjt",
      title: "数据科学与大数据技术学士",
      organization: "山东交通学院",
      period: "2021 - 2025",
      bullets: ["平均成绩：88.97/100，专业排名 2/118", "国家励志奖学金；济南奖学金；优秀毕业（论文）设计；2025 年度山东省优秀学生", "以项目负责人身份多次在‘大创’、‘挑战杯’等 A 类赛事中获得国家级、省级奖项"]
    },
    {
      id: "military-service",
      title: "服役经历",
      organization: "中国人民解放军陆军特种作战某旅",
      period: "2019 - 2021",
      bullets: ["获四有优秀士兵勋章、献身国防铜质勋章"]
    }
  ],
  projects: {
    "normacore-agent": {
      title: "NormaCore 智能机械臂 Agent 控制系统", organization: "NormaCore CIC Hackathon 团队项目", period: "2026.11",
      summary: "构建面向 VLA 的智能机械臂控制系统，使 Claude 能够理解任务并通过可复用 MCP 技能直接操作实体机械臂。",
      stack: "VLA、Claude、MCP、Python、NormaCore Station、AprilTag、机器人视觉、逆运动学",
      result: "完成可运行实机演示，由 Claude 自主完成从视觉观察、任务规划到实体抓取和结果复核的闭环流程。",
      bullets: ["构建 VLA/Agent 可调用的实体机械臂动作层，将自然语言指令转化为观察、规划、抓取和放置的闭环任务", "设计带视觉结果验证、自动重试与安全约束的 MCP 技能，为 VLA 智能体统一接入顶部及腕部相机、NormaCore Station 与逆运动学控制", "实现 AprilTag 工作区定位、九点放置标定与受控多视角采集，提高实体操作的可复用性与可靠性"]
    },
    "ai-compute-platform": {
      title: "AI 算力交易与模型服务平台", organization: "独立项目", period: "2026.11 - 至今",
      summary: "搭建统一 AI 算力与模型服务平台，整合 8× NVIDIA B300 GPU、私有化模型推理服务及商业大模型 API。",
      stack: "8× NVIDIA B300 GPU、离线模型部署、推理优化、LLM API 网关、Claude、ChatGPT",
      result: "打通本地高性能推理与云端大模型服务，形成统一的算力和模型 API 交付入口。",
      bullets: ["搭建并管理由 8× NVIDIA B300 GPU 组成的模型服务环境，统一算力资源、模型实例与推理接口", "完成离线大模型私有化部署与推理优化，围绕模型加载、显存利用、并发处理和服务稳定性提升部署效率", "构建统一 LLM API 中转层，接入 Claude、ChatGPT 及本地模型，实现多模型统一调用、请求路由与用量记录"]
    },
    "anythingmcp-sandbox": {
      title: "AnythingMCP Code Mode 沙箱", organization: "Black Forest Hackathon 团队项目", period: "2026.10",
      bullets: ["构建可保存脚本的 Code Mode，在 MCP 连接器旁执行 JavaScript，仅将聚合结果返回给模型", "实现隔离 V8 运行时、默认只读、租户级鉴权、工具声明、资源限制与审计链路", "通过 81 项端到端检查与 20 项隔离测试，并对 15 万订单数据集完成基准验证"]
    },
    "parcel-sorting": {
      title: "中国邮政快递站智能分拣系统", organization: "团队协作项目", period: "2026.03 - 至今",
      summary: "面向中国邮政快递站开发视觉引导机器人分拣单元，将确定性三维抓取与面向 VLA 的感知、动作接口结合。",
      stack: "VLA 兼容动作接口、Python、YOLO、Open3D、RGB-D、TCP/IP、机械臂 I/O 控制",
      result: "已在济南市邮政快递集散点试运行一个月。",
      bullets: ["搭建 Nova5 机械臂、Orbbec 深度相机与 Schmalz 真空吸盘的模块化感知执行链路，将识别、抓取和放置封装为 VLA/Agent 可调度动作", "融合 YOLO 与 RGB-D 点云实现稳定的底层抓取执行，为后续 VLA 高层任务规划提供确定性机器人能力", "集成机械臂运动、真空 I/O 与抓取放置状态机，形成统一操作流程", "实现下一目标预选、重复目标过滤、失败恢复与实时监控；系统已在济南邮政快递集散点试运行一个月"]
    },
    "quzhou-guide": {
      title: "杭州衢州古城智能讲解器", organization: "山东有向图智能科技有限公司", period: "2025.09 - 2026.02",
      summary: "开发融合景区知识、游客问答、位置触发与克隆语音播报的 AI 讲解系统，形成完整现场交互体验。",
      stack: "LLM、RAG、声音克隆、RFID、古城知识库",
      result: "完成支持中英文地图讲解与问答交互的现场原型。",
      bullets: ["构建古城知识库与 RAG 检索链路，将历史资料转化为有知识依据的游客问答和景点讲解", "设计儿童、成人与老年游客差异化回复风格，按人群调整词汇、信息密度和讲解节奏", "集成声音克隆与 RFID 点位触发，使游客到达实体景点时自动加载对应上下文并启动对话式语音讲解"]
    },
    "railway-monitoring": {
      title: "中铁华铁维保系统", organization: "中铁华铁", period: "2023.09 - 2024.08",
      summary: "构建铁路检修地库边缘 AI 维保平台，将多路现场视频转化为实时设备状态与作业信息。",
      stack: "RTSP、NVIDIA Jetson、DeepStream、边缘 AI、Kafka、MQTT",
      result: "重庆及滁宁段已部署运行，墨西哥段已完成预交付。",
      bullets: ["构建面向实际生产环境的智能维保平台，单站点并发处理 30+ 路 1080p RTSP 视频流", "打通 Jetson 硬件解码、DeepStream 推理与二次识别，覆盖受电弓、隔离开关、车头和车辆标识等关键对象", "通过 Kafka 与 MQTT 将 AI 识别结果接入业务系统；重庆及滁宁段已部署运行，墨西哥段完成预交付"]
    },
    "drone-inspection": {
      title: "国家能源集团铁路巡检系统", organization: "国家能源集团", period: "2024.12 - 2025.05",
      summary: "构建面向大规模无人机影像的智能铁路巡检平台，将现场数据转化为缺陷位置、结构化结论与设备维保知识。",
      stack: "Qwen2.5-VL、视觉语言模型、图像与视频分析、知识图谱",
      result: "支持标准化巡检并形成超过 100 TB、覆盖 50 余类设备与缺陷的数据库。",
      bullets: ["开发无人机视角小目标与缺陷检测能力，覆盖 50 余类铁路设备及异常类型", "引入 Qwen2.5-VL 完成可解释缺陷定位与结构化零样本、少样本巡检分析，补充固定类别检测能力", "构建设备故障知识图谱并支撑超 100 TB 巡检数据平台，为标准化复核与维保分析提供基础"]
    },
    "autonomous-drone": {
      title: "自主无人机导航与目标跟踪", organization: "本科毕业设计", period: "2025.01 - 2025.06",
      summary: "独立开发基于 DJI Tello 单目 RGB 视频的目标车辆跟踪、动态避障与三维环境重建流程。",
      stack: "YOLOv11、AprilTag、Depth Anything v2、Sobel、MASt3R-SLAM、Tello 飞行控制",
      result: "完成从视频流、视觉感知到飞行控制的端到端集成。",
      bullets: ["独立开发，融合 YOLOv11、AprilTag 与图像网格控制实现目标车辆跟踪", "结合 Depth Anything v2 与 Sobel 水平梯度实现动态避障", "集成 MASt3R-SLAM，通过动态目标掩膜与置信度过滤降低地图干扰", "完成 Tello 视频流、视觉感知到飞行控制的端到端集成"]
    },
    bearfit: {
      title: "BearFit 多设备 IMU 健身感知系统", organization: "个人项目", period: "2024.09 - 2025.04；后续扩展戒指",
      bullets: ["融合手机、Apple Watch、耳机与 IMU 戒指数据进行身体动作感知", "基于 MQTT 与 FastAPI 构建多设备同步数据流", "面向日常健身场景设计实时训练追踪与动作反馈"]
    },
    "music-universe": {
      title: "音乐宇宙", organization: "数据可视化项目", period: "2025",
      bullets: ["将一百万首歌曲映射为可交互探索的视觉宇宙", "使用 XGBoost、PCA 与 UMAP 分析音乐流派及结构", "基于 Million Song Dataset 探索长期音乐趋势"]
    },
    braindance: {
      title: "Brain Dance VR", organization: "虚拟现实交互项目", period: "2025",
      bullets: ["基于 Quest 3 与 Unity 构建受《赛博朋克 2077》启发的录制记忆体验", "引入 3D Gaussian Splatting 实景重建，结合时间拖拽、记忆回放与分层线索发现"]
    },
    "soarm-vision": {
      title: "LeRobot SO-ARM101 视觉交互机械臂", organization: "个人项目", period: "2026",
      bullets: ["接入大模型 API，构建从视觉输入到机械臂动作的交互流程", "结合光流跟踪与简化场景图，减少完整图像上传与视觉 Token 开销"]
    },
    "llm-gateway": {
      title: "大模型 API 中转站", organization: "个人项目", period: "2025.02 - 至今",
      bullets: ["构建 Claude、OpenAI、DeepSeek、Kimi 等模型的统一 API 访问入口", "持续提供模型调用服务：https://aaccx.pw/"]
    },
    "zilo-ring": {
      title: "Zilo Ring：IMU 戒指微手势输入", organization: "个人项目", period: "2026",
      bullets: ["构建 Linux 低延迟应用，将 BLE IMU 戒指捕捉的手指细微动作转换为离散输入", "将向下、向上微手势分别编码为 0/1，以快速双次动作为确认，将摩斯码序列编译为文本", "实现 IMU 偏置校正、动作时序分段、波形 KNN 分类、拒识诊断与识别日志持久化"]
    },
    "e-david": {
      title: "E-David 绘画机器人", organization: "康斯坦茨大学研究项目", period: "2025 - 至今",
      bullets: ["参与康斯坦茨大学 E-David 绘画机器人项目的研究与开发", "探索从视觉输入、绘制路径生成到机器人实体绘画执行的完整流程"]
    }
  },
  experience: [
    { id: "algorithm-intern", title: "LLM 工程师", organization: "山东有向图智能科技有限公司", period: "2025.09 - 2026.02", bullets: ["负责智能讲解器的 LLM 微调、RAG 与知识图谱构建", "服务杭州中国茶叶博物馆及衢州古城项目"] },
    { id: "railway-engineer", title: "算法工程师", organization: "中铁华铁工程设计集团有限公司", period: "2023.09 - 2024.08", bullets: ["牵头墨西哥、重庆及滁宁段铁路检修地库智能维保模块建设", "从零完成通信系统、算法模块与 DDC 柜的一体化构建"] },
    { id: "web-intern", title: "Web 工程师实习生", organization: "百工信息科技", period: "2025.06 - 2025.09", bullets: ["开发施工动态监测平台的后端与前端功能", "设计 API 并与工程团队协作完成系统集成"] }
  ],
  publications: [
    {
      id: "vast-agent-analysis",
      title: "Agent Anomaly Event-Chain Analysis Framework",
      bullets: ["提出面向 Agent 工作流的异常事件链路追踪与分析框架", "获得 Award for Innovative Support for Analytical Pivoting，并在波士顿 IEEE Workshop 进行演讲"]
    },
    {
      id: "svd-imoe",
      title: "SVD-IMOE: Pretrained Spectral Directions as Implicit Routers for Low-Rank Adaptation",
      bullets: ["ICLR 2027 投稿中"]
    },
    {
      id: "insulator-uav",
      title: "无人机视角下的轻量化绝缘子缺陷检测算法",
      bullets: ["提出面向无人机图像绝缘子缺陷检测的轻量化深度学习模型", "发表于《北京航空航天大学学报》（2025）"]
    },
    {
      id: "mapf-wt-rbf",
      title: "基于 WT-RBF Linear 与特征增强的多机器人路径规划",
      bullets: ["参与提出基于 DHC 的多机器人路径规划方法，引入 CBAM、WT-RBF Linear 与冲突消解策略", "发表于《南京邮电大学学报（自然科学版）》（2026）；平均成功率达到 96.5%"]
    }
  ]
};
