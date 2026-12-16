window.QUESTIONS = [
  {
    "id": "cycle-order",
    "part": "cycle",
    "source": "Checklist machine cycle; 2425_2 Q15(b); 2324_2 Q13",
    "stem": "Which sequence is the machine cycle to recite for every instruction?",
    "options": [
      {
        "id": "a",
        "text": "Fetch → Decode → Execute → Store"
      },
      {
        "id": "b",
        "text": "Compile → Link → Load → Run"
      },
      {
        "id": "c",
        "text": "Boot → Login → Fetch → Halt"
      },
      {
        "id": "d",
        "text": "Map → Replace → Refresh → Write"
      }
    ],
    "answer": "a",
    "explainEn": "The cycle repeated for every instruction is Fetch, Decode, Execute, Store. Fetch brings the instruction in, Decode works out what it means, Execute does the operation, and Store writes a result back when the instruction needs that.",
    "explainZh": "每條指令重複嘅機器週期係 Fetch、Decode、Execute、Store。先攞指令，再解讀，再執行，需要時先將結果存返。"
  },
  {
    "id": "cycle-pc-trap",
    "part": "cycle",
    "source": "Checklist fetch trap; 2526_2 C2(a); 2425_2 Q15(b)",
    "stem": "After the fetch step Mem[PC] → IR, where does the program counter point?",
    "options": [
      {
        "id": "a",
        "text": "Still at the instruction that was just copied into the IR"
      },
      {
        "id": "b",
        "text": "At the next instruction, because PC was incremented during fetch"
      },
      {
        "id": "c",
        "text": "At the accumulator, which now holds the opcode"
      },
      {
        "id": "d",
        "text": "At the reset vector in the BIOS ROM"
      }
    ],
    "answer": "b",
    "explainEn": "Fetch copies Mem[PC] into the IR and then does PC ← PC + 1. The trap is that, once fetch finishes, PC already addresses the next instruction, not the one now sitting in the IR.",
    "explainZh": "Fetch 會將 Mem[PC] 抄入 IR，然後 PC ← PC + 1。所以攞完指之後，PC 已經指向下一條，唔係仲指住 IR 入面嗰條。"
  },
  {
    "id": "cycle-who-fetch",
    "part": "cycle",
    "source": "2526_2 C2(a) Tables 4–5; 2425_2 Q15(b)",
    "stem": "Which register is updated as a matter of course after every fetch?",
    "options": [
      {
        "id": "a",
        "text": "Program counter (PC)"
      },
      {
        "id": "b",
        "text": "Accumulator (AC)"
      },
      {
        "id": "c",
        "text": "The condition-code register only"
      },
      {
        "id": "d",
        "text": "The cache tag of every line"
      }
    ],
    "answer": "a",
    "explainEn": "The statement “automatically updated after every fetch” matches the PC. The AC is not part of an ordinary fetch, and the IR is loaded with the instruction rather than incremented.",
    "explainZh": "「每次 fetch 之後自動更新」指嘅係 PC。普通攞指唔會改 AC；IR 係載入成條指令，而唔係加一。"
  },
  {
    "id": "cycle-ir",
    "part": "cycle",
    "source": "2526_2 C2(a); 2021_1 Q1(a)",
    "stem": "During decode, which register holds the instruction the control unit is examining?",
    "options": [
      {
        "id": "a",
        "text": "Instruction register (IR)"
      },
      {
        "id": "b",
        "text": "Memory address register (MAR) only"
      },
      {
        "id": "c",
        "text": "Program counter, which still holds the opcode bits"
      },
      {
        "id": "d",
        "text": "Stack pointer"
      }
    ],
    "answer": "a",
    "explainEn": "The IR is the buffer between memory and the control unit during decoding. The control unit reads the opcode and operand fields from the IR. In a normal decode the PC is not updated and the AC is not involved.",
    "explainZh": "解碼時，控制單元睇嘅係 IR。IR 就係記憶體同控制單元之間嘅緩衝。正常解碼唔會改 PC，AC 亦唔參與。"
  },
  {
    "id": "cycle-ac-exec",
    "part": "cycle",
    "source": "2425_2 Q15(b); 2526_2 C2(a)",
    "stem": "In the classic mini-ISA, what does the accumulator hold during the execute stage of an arithmetic instruction?",
    "options": [
      {
        "id": "a",
        "text": "The ALU result"
      },
      {
        "id": "b",
        "text": "The address of the next instruction"
      },
      {
        "id": "c",
        "text": "A copy of the BIOS"
      },
      {
        "id": "d",
        "text": "The cache line offset"
      }
    ],
    "answer": "a",
    "explainEn": "Execute writes the ALU result into the AC. The IR still holds the instruction being executed. The PC changes in this stage only when the instruction is a branch.",
    "explainZh": "執行階段會將 ALU 結果放入 AC。IR 仍然留住而家呢條指令。PC 只有喺分支指令先會喺呢個階段改變。"
  },
  {
    "id": "cycle-decode-false",
    "part": "cycle",
    "source": "2526_2 C2(a); 2425_2 Q15(b)",
    "stem": "Which statement about the decode stage is right?",
    "options": [
      {
        "id": "a",
        "text": "The PC is updated on every decode, and the AC is cleared"
      },
      {
        "id": "b",
        "text": "The control unit decodes the IR; the PC stays put; the AC is not used"
      },
      {
        "id": "c",
        "text": "Decode always stores the ALU result back to main memory"
      },
      {
        "id": "d",
        "text": "Decode is skipped whenever the cache hits"
      }
    ],
    "answer": "b",
    "explainEn": "Decode examines the instruction already in the IR. It does not bump the PC, and the accumulator is idle. Those two traps are the usual wrong answers.",
    "explainZh": "解碼只係拆 IR 入面嘅指令。呢一步唔會推 PC，累加器亦唔使郁。呢兩個就係最常見嘅陷阱。"
  },
  {
    "id": "cycle-mar-mbr",
    "part": "cycle",
    "source": "2021_1 Q1(a)",
    "stem": "What do MAR and MBR do on a memory transfer?",
    "options": [
      {
        "id": "a",
        "text": "MAR holds the address; MBR holds the data word being transferred"
      },
      {
        "id": "b",
        "text": "MAR holds the data; MBR holds the opcode name"
      },
      {
        "id": "c",
        "text": "Both hold copies of the program counter"
      },
      {
        "id": "d",
        "text": "MAR is the cache, and MBR is the hard disk"
      }
    ],
    "answer": "a",
    "explainEn": "The memory address register presents the location. The memory buffer register holds the word moving to or from memory. They are control-and-status registers, not the user-visible accumulator.",
    "explainZh": "MAR 放要存取嘅地址，MBR 放正在傳送嘅資料字。佢哋係控制／狀態暫存器，唔係累加器。"
  },
  {
    "id": "cycle-five-pc",
    "part": "cycle",
    "source": "2223_1_LA Q3(a); 2021_1 Q1(b)",
    "stem": "In the five-step fetch used on the older papers, which step both reads the instruction and increments the PC?",
    "options": [
      {
        "id": "a",
        "text": "Step 1, when the processor merely decides to fetch"
      },
      {
        "id": "b",
        "text": "Step 3: the control unit asserts Read, the word returns on the data bus into the MBR, and PC ← PC + 1"
      },
      {
        "id": "c",
        "text": "Step 5, after the instruction has already been executed"
      },
      {
        "id": "d",
        "text": "There is no PC update until the instruction finishes executing"
      }
    ],
    "answer": "b",
    "explainEn": "Step 1 starts the fetch. Step 2 places the PC address into the MAR and onto the address bus. Step 3 asserts Read, returns the word into the MBR, and increments the PC. Step 4 loads the IR. Step 5 decodes the IR and produces the control signals.",
    "explainZh": "第一步開始攞指。第二步將 PC 地址放入 MAR 同位址匯流排。第三步先發出 Read，資料經資料匯流排入 MBR，同時 PC 加 1。第四步載入 IR。第五步由控制單元解碼並產生控制訊號。"
  },
  {
    "id": "cycle-bus-read",
    "part": "cycle",
    "source": "Checklist four-step memory read; NonCalc §3.2",
    "stem": "A one-word read from memory uses the three buses in which order?",
    "options": [
      {
        "id": "a",
        "text": "Address on the address bus, Read on the control bus, data back on the data bus, then latch into a register"
      },
      {
        "id": "b",
        "text": "Data first, then the address, and the control bus is never used"
      },
      {
        "id": "c",
        "text": "The control bus carries the address and the address bus carries the data"
      },
      {
        "id": "d",
        "text": "The CPU writes the word before it sends the address"
      }
    ],
    "answer": "a",
    "explainEn": "Put the address on the address bus, assert Read on the control bus, take the contents from the data bus, and latch them into a register such as the IR or the AC. This four-step bus read is the transport. The five-step fetch is the same idea wrapped around PC, MAR, MBR and IR.",
    "explainZh": "先將地址放上位址匯流排，再用控制匯流排發 Read，資料由資料匯流排返嚟，最後鎖入 IR 或 AC 之類嘅暫存器。呢四步係匯流排讀法；五步攞指係同一件事，再包埋 PC、MAR、MBR 同 IR。"
  },
  {
    "id": "cycle-basic-plus-irq",
    "part": "cycle",
    "source": "2122_2 Q2",
    "stem": "How does an enabled interrupt fit the basic instruction cycle?",
    "options": [
      {
        "id": "a",
        "text": "The processor checks for a pending interrupt after an instruction, then runs an interrupt cycle before fetching the next one"
      },
      {
        "id": "b",
        "text": "Interrupts replace the fetch stage on every instruction"
      },
      {
        "id": "c",
        "text": "The interrupt is serviced only when the machine is powered off"
      },
      {
        "id": "d",
        "text": "A pending interrupt is ignored until the BIOS runs again"
      }
    ],
    "answer": "a",
    "explainEn": "The basic cycle is still fetch plus execute. With interrupts enabled, the processor looks for a pending interrupt at the checkpoint after execute, saves state, runs the ISR, then resumes. Devices are much slower than the CPU, so this avoids busy-waiting.",
    "explainZh": "基本週期仍然係 fetch 加 execute。開咗中斷之後，執行完會檢查有冇 pending 中斷，有就做中斷週期，再返去攞下一條。裝置遠慢過 CPU，所以唔使傻等。"
  },
  {
    "id": "struct-four",
    "part": "structure",
    "source": "Midterm_test_2023_a Q3(b); 2223_1_LA Q3(b); 2526_1 C2(a)",
    "stem": "What are the four top-level structural components of a computer?",
    "options": [
      {
        "id": "a",
        "text": "CPU, main memory, I/O, and system interconnection (the system bus)"
      },
      {
        "id": "b",
        "text": "Keyboard, monitor, mouse, and printer"
      },
      {
        "id": "c",
        "text": "Compiler, assembler, linker, and loader"
      },
      {
        "id": "d",
        "text": "L1, L2, L3, and disk"
      }
    ],
    "answer": "a",
    "explainEn": "The top-down view is CPU, main memory, I/O, and the system interconnection that joins them. Peripherals sit behind I/O modules. Caches and disks are parts of the memory hierarchy, not a replacement for these four.",
    "explainZh": "由上而下四大件係 CPU、主記憶體、I/O，同埋將佢哋連埋嘅系統互連（系統匯流排）。鍵盤螢幕係 I/O 後面嘅裝置，唔係頂層四大件。"
  },
  {
    "id": "struct-inside-cpu",
    "part": "structure",
    "source": "Checklist Slot 5; 2223_2 Q1(b) (same paper as 2023_S2)",
    "stem": "Which set is inside the processor itself?",
    "options": [
      {
        "id": "a",
        "text": "Control unit, ALU, registers, and clock"
      },
      {
        "id": "b",
        "text": "Hard disk, keyboard, GPU, and printer"
      },
      {
        "id": "c",
        "text": "Compiler, operating system, browser, and shell"
      },
      {
        "id": "d",
        "text": "Page table, file system, scheduler, and driver"
      }
    ],
    "answer": "a",
    "explainEn": "Inside the CPU are the control unit, the ALU, the registers, and the clock that paces them. The disk and the keyboard are outside, reached through I/O.",
    "explainZh": "CPU 入面係控制單元、ALU、暫存器，同時鐘。硬碟同鍵盤喺外面，要經 I/O 先接觸到。"
  },
  {
    "id": "struct-functions",
    "part": "structure",
    "source": "2223_1_LA Q1(a)",
    "stem": "What are the four basic functions of a computer?",
    "options": [
      {
        "id": "a",
        "text": "Data processing, data storage, data movement, and control"
      },
      {
        "id": "b",
        "text": "Boot, login, compile, and print"
      },
      {
        "id": "c",
        "text": "Fetch only, with no store or movement"
      },
      {
        "id": "d",
        "text": "Encryption, compression, backup, and mail"
      }
    ],
    "answer": "a",
    "explainEn": "Stallings’ four functions are data processing, data storage, data movement, and control. They line up with the ALU, memory, buses and I/O, and the control unit.",
    "explainZh": "四大功能係資料處理、資料儲存、資料移動同控制。分別對應 ALU、記憶體、匯流排／I/O，同埋控制單元。"
  },
  {
    "id": "struct-cpu-core",
    "part": "structure",
    "source": "2223_2 Q1(b) (same paper as 2023_S2); 2425_2 Q15(a)",
    "stem": "Which distinction matches CPU, core, and processor?",
    "options": [
      {
        "id": "a",
        "text": "A CPU is ALU + control unit + registers. A core is one such unit on a chip. A processor is the silicon that can hold one or more cores."
      },
      {
        "id": "b",
        "text": "A core is the whole motherboard, and a CPU is only the fan"
      },
      {
        "id": "c",
        "text": "A processor is software, and a core is the operating system"
      },
      {
        "id": "d",
        "text": "CPU, core, and processor are three names for the hard disk"
      }
    ],
    "answer": "a",
    "explainEn": "On a single-CPU machine the CPU is what people call the processor: ALU, control unit, and registers. A core is one of those processing units on a chip. The processor is the physical chip, which may contain several cores.",
    "explainZh": "單核系統入面，CPU 就係人哋叫嘅 processor：ALU、控制單元同暫存器。Core 係晶片上一個運算單元。Processor 係嗰塊矽片，入面可以有一個或多個 core。"
  },
  {
    "id": "struct-buses",
    "part": "structure",
    "source": "NonCalc PP-C4; Mock midterm bus question",
    "stem": "On a read, what does each system bus carry?",
    "options": [
      {
        "id": "a",
        "text": "Address bus: where. Data bus: the word. Control bus: the read/write timing."
      },
      {
        "id": "b",
        "text": "Address bus carries the file name, data bus carries the clock, control bus carries pixels"
      },
      {
        "id": "c",
        "text": "All three buses carry the same opcode at the same time"
      },
      {
        "id": "d",
        "text": "Only the data bus exists; address and control are software"
      }
    ],
    "answer": "a",
    "explainEn": "Address says where, data says what, control says when and whether it is a read or a write. A read from an I/O module uses the same three roles.",
    "explainZh": "位址匯流排講邊度，資料匯流排講傳咩，控制匯流排講幾時同讀定寫。由 I/O 模組讀一個字都係呢三個角色。"
  },
  {
    "id": "struct-program-run",
    "part": "structure",
    "source": "Midterm_test_2023_a Q3(a)",
    "stem": "A program run starts with “instruction bytes are copied from storage into RAM”. What comes next?",
    "options": [
      {
        "id": "a",
        "text": "The CPU starts at the first instruction and repeats fetch, interpret-and-execute, then fetch the next one using the PC"
      },
      {
        "id": "b",
        "text": "The CPU executes the instructions directly from the hard disk, never using RAM"
      },
      {
        "id": "c",
        "text": "The assembler runs the program one source line at a time"
      },
      {
        "id": "d",
        "text": "The BIOS shuts the machine down"
      }
    ],
    "answer": "a",
    "explainEn": "Step (a) on that midterm is the copy into RAM. Then the CPU begins at the first instruction and loops: fetch, interpret and execute, fetch the next, with the PC keeping the place.",
    "explainZh": "期中卷步驟 a 係由儲存裝置抄入 RAM。之後 CPU 由第一條指令開始循環：攞指、解讀並執行、再用 PC 攞下一條。"
  },
  {
    "id": "struct-hier-cpu",
    "part": "structure",
    "source": "2425_2 Q15(a)",
    "stem": "On this single-processor hierarchy, number 6 is the ALU (the paper’s own example). Number 4 is the block that expands into 5, 6, 7 and 8. What is number 4?",
    "options": [
      {
        "id": "a",
        "text": "The CPU"
      },
      {
        "id": "b",
        "text": "Main memory"
      },
      {
        "id": "c",
        "text": "A single register"
      },
      {
        "id": "d",
        "text": "The hard disk"
      }
    ],
    "answer": "a",
    "explainEn": "The outer computer circle holds 1 I/O, 2 main memory, 3 the system bus, and 4 the CPU. The CPU circle then holds 5 registers, 6 ALU, 7 internal bus, and 8 control unit. So the block that contains the ALU is the CPU.",
    "explainZh": "外圈電腦係 1 I/O、2 主記憶體、3 系統匯流排、4 CPU。CPU 再展開係 5 暫存器、6 ALU、7 內部匯流排、8 控制單元。包住 ALU 嗰舊就係 CPU。",
    "figure": "figures/hierarchy-single.png",
    "figureAlt": "Single-processor hierarchy. The outer computer circle contains 1, 2, 3 and green 4. Number 4 expands into 5, 6, 7 and green 8. Number 8 expands into 9, 10 and 11."
  },
  {
    "id": "struct-hier-cu",
    "part": "structure",
    "source": "2425_2 Q15(a)",
    "stem": "Still on this figure, number 8 expands into 9, 10 and 11. What is number 8?",
    "options": [
      {
        "id": "a",
        "text": "The control unit"
      },
      {
        "id": "b",
        "text": "The ALU"
      },
      {
        "id": "c",
        "text": "Main memory"
      },
      {
        "id": "d",
        "text": "An I/O device"
      }
    ],
    "answer": "a",
    "explainEn": "Number 8 is the control unit. Its expansion is 9 sequencing logic, 10 control-unit registers and decoders, and 11 control memory. Number 6, not 8, is the ALU.",
    "explainZh": "8 係控制單元。佢再展開係 9 sequencing logic、10 控制單元暫存器同解碼器、11 control memory。ALU 係 6，唔係 8。",
    "figure": "figures/hierarchy-single.png",
    "figureAlt": "Single-processor hierarchy showing the control-unit circle numbered 8, containing 9, 10 and 11."
  },
  {
    "id": "struct-hier-l3",
    "part": "structure",
    "source": "2425_2 Q15(a)",
    "stem": "On the multicore figure, block 12 contains several blocks numbered 13 and two blocks numbered 14. What are the blocks numbered 14?",
    "options": [
      {
        "id": "a",
        "text": "L3 cache"
      },
      {
        "id": "b",
        "text": "The keyboard controller"
      },
      {
        "id": "c",
        "text": "BIOS ROM"
      },
      {
        "id": "d",
        "text": "Individual general-purpose registers"
      }
    ],
    "answer": "a",
    "explainEn": "12 is the processor chip, 13 is a core, and 14 is L3 cache. Inside a core, 15 is instruction logic, 6 is the ALU again, 16 is load/store logic, 17 is the instruction cache, and 18 is the data cache.",
    "explainZh": "12 係處理器晶片，13 係 core，14 係 L3 cache。核心入面 15 係 instruction logic，6 又係 ALU，16 係 load/store，17 係指令快取，18 係資料快取。",
    "figure": "figures/hierarchy-multi.png",
    "figureAlt": "Multicore hierarchy. Block 12 is the processor chip with cores numbered 13 and blocks numbered 14. A core zoom shows 15, 6, 16, instruction caches 17 and data caches 18."
  },
  {
    "id": "struct-hier-mem",
    "part": "structure",
    "source": "2425_2 Q15(a)",
    "stem": "In the outer computer circle, number 2 sits beside the CPU (number 4) and is not inside the CPU circle. What is number 2?",
    "options": [
      {
        "id": "a",
        "text": "Main memory"
      },
      {
        "id": "b",
        "text": "The ALU"
      },
      {
        "id": "c",
        "text": "Sequencing logic"
      },
      {
        "id": "d",
        "text": "L3 cache"
      }
    ],
    "answer": "a",
    "explainEn": "The four top-level pieces are numbered 1 I/O, 2 main memory, 3 system bus, 4 CPU. Number 2 is main memory. The ALU is 6, inside the CPU.",
    "explainZh": "頂層四件編號係 1 I/O、2 主記憶體、3 系統匯流排、4 CPU。所以 2 係主記憶體。ALU 係 CPU 入面嘅 6。",
    "figure": "figures/hierarchy-single.png",
    "figureAlt": "Outer computer circle with numbers 1, 2, 3 and green 4, which is the CPU."
  },
  {
    "id": "struct-atmega-map",
    "part": "structure",
    "source": "2526_1 C2(a)",
    "stem": "On this ATmega328P diagram, the ALU, program counter, instruction register and instruction decoder map to which structural component? The paper’s own example maps the SPI unit to I/O.",
    "options": [
      {
        "id": "a",
        "text": "CPU"
      },
      {
        "id": "b",
        "text": "I/O module"
      },
      {
        "id": "c",
        "text": "System bus"
      },
      {
        "id": "d",
        "text": "Secondary storage"
      }
    ],
    "answer": "a",
    "explainEn": "ALU, general-purpose registers, program counter, instruction register and instruction decoder are the CPU. Flash, SRAM and EEPROM are memory. SPI, the watchdog, the interrupt unit and the I/O modules are I/O. The data bus is the system bus.",
    "explainZh": "ALU、通用暫存器、PC、IR 同指令解碼器屬 CPU。Flash、SRAM、EEPROM 屬記憶體。SPI、watchdog、中斷單元同 I/O module 屬 I/O。資料匯流排就係系統匯流排。",
    "figure": "figures/atmega328p.png",
    "figureAlt": "ATmega328P block diagram with Flash, the CPU datapath, data SRAM, EEPROM, an 8-bit data bus, and I/O blocks including SPI."
  },
  {
    "id": "boot-rom",
    "part": "boot",
    "source": "Checklist BIOS; Midterm_test_Q_S3_2023 Q1(a)",
    "stem": "Where does the BIOS code live, and what is it for?",
    "options": [
      {
        "id": "a",
        "text": "In ROM. It is the basic code that starts and checks the PC hardware."
      },
      {
        "id": "b",
        "text": "In a user document on the desktop"
      },
      {
        "id": "c",
        "text": "Only in the cloud, downloaded after login"
      },
      {
        "id": "d",
        "text": "Inside the keyboard switch matrix"
      }
    ],
    "answer": "a",
    "explainEn": "BIOS means Basic Input/Output System. It is firmware in ROM, so it is still there when RAM is empty at power-on. It checks hardware and then loads the operating system.",
    "explainZh": "BIOS 即係基本輸入輸出系統，係 ROM 入面嘅韌體。開機時 RAM 仲係空，所以要靠 ROM。佢檢查硬件，再載入作業系統。"
  },
  {
    "id": "boot-a",
    "part": "boot",
    "source": "Midterm_test_Q_S3_2023 Q1(a)",
    "stem": "Fill blank A: “The CPU starts and fetches (A) into RAM from the BIOS.”",
    "options": [
      {
        "id": "a",
        "text": "Instructions"
      },
      {
        "id": "b",
        "text": "The user’s photographs"
      },
      {
        "id": "c",
        "text": "A compiled Java program from the desktop"
      },
      {
        "id": "d",
        "text": "The printer queue"
      }
    ],
    "answer": "a",
    "explainEn": "Blank A is instructions. At power-on the CPU fetches BIOS instructions from ROM into RAM. It is not yet fetching the operating system.",
    "explainZh": "空格 A 係 instructions（指令）。一通電，CPU 由 BIOS 攞指令入 RAM，呢陣仲未係攞作業系統。"
  },
  {
    "id": "boot-b",
    "part": "boot",
    "source": "Midterm_test_Q_S3_2023 Q1(a); checklist blank B",
    "stem": "Fill blank B: “The BIOS … does some basic checks to make sure the (B) is working properly. For example, it will look for the RAM.”",
    "options": [
      {
        "id": "a",
        "text": "The computer (the hardware)"
      },
      {
        "id": "b",
        "text": "The C compiler"
      },
      {
        "id": "c",
        "text": "The spreadsheet the user had open last night"
      },
      {
        "id": "d",
        "text": "The Wi-Fi password"
      }
    ],
    "answer": "a",
    "explainEn": "The lecture sentence is that the BIOS makes sure the computer is working. Looking for RAM is only the example, so RAM itself is not the blank. Some checklists also say “hardware”.",
    "explainZh": "講義句係確保部電腦運作正常。搵 RAM 只係例子，所以空格唔係 RAM 本身。有啲清單會寫 hardware，意思一樣。"
  },
  {
    "id": "boot-cde",
    "part": "boot",
    "source": "Midterm_test_Q_S3_2023 Q1(a)",
    "stem": "After the hardware check, the BIOS looks for (C), loads the operating system into (D), and (E) transfers control to the OS. Which triple is right?",
    "options": [
      {
        "id": "a",
        "text": "C = operating system, D = RAM, E = BIOS"
      },
      {
        "id": "b",
        "text": "C = compiler, D = the keyboard, E = the user"
      },
      {
        "id": "c",
        "text": "C = RAM, D = the hard disk, E = the ALU"
      },
      {
        "id": "d",
        "text": "C = a USB mouse, D = ROM, E = the printer"
      }
    ],
    "answer": "a",
    "explainEn": "The BIOS looks for the operating system, fetches it from the hard drive into RAM, and then the BIOS hands control to the OS. After that the OS runs the CPU and the BIOS does very little.",
    "explainZh": "BIOS 搵作業系統，由硬碟載入 RAM，然後由 BIOS 將控制權交俾 OS。之後主要由 OS 調度，BIOS 幾乎唔再做事。"
  },
  {
    "id": "boot-order",
    "part": "boot",
    "source": "2425_1 Q13(b)",
    "stem": "Which startup order is right?",
    "options": [
      {
        "id": "a",
        "text": "CPU runs BIOS from ROM, BIOS checks hardware, BIOS loads the OS from the disk into RAM, BIOS transfers control to the OS"
      },
      {
        "id": "b",
        "text": "The OS runs first and then creates the BIOS"
      },
      {
        "id": "c",
        "text": "The user program is fetched before any firmware runs"
      },
      {
        "id": "d",
        "text": "RAM keeps the OS while the power is off, so BIOS is unnecessary"
      }
    ],
    "answer": "a",
    "explainEn": "Power-on starts in firmware, not in the OS. BIOS checks the machine, finds the boot device, loads the OS into RAM, and only then gives the CPU to the OS.",
    "explainZh": "開機由韌體開始，唔係由 OS 開始。BIOS 檢查機器、搵開機裝置、將 OS 載入 RAM，先至交棒。"
  },
  {
    "id": "boot-secondary",
    "part": "boot",
    "source": "2425_1 Q13(a)",
    "stem": "Why is secondary storage (a hard disk or SSD) part of the system, alongside RAM?",
    "options": [
      {
        "id": "a",
        "text": "It is non-volatile, much larger, and cheaper per bit, so it keeps the OS, programs and files while power is off"
      },
      {
        "id": "b",
        "text": "It is faster than registers and is where the ALU writes every result"
      },
      {
        "id": "c",
        "text": "It replaces the address bus"
      },
      {
        "id": "d",
        "text": "It is volatile, so it is cleared on every fetch"
      }
    ],
    "answer": "a",
    "explainEn": "RAM is fast and volatile, and it costs more per bit. Secondary storage keeps the OS, programs and files with the power off. At boot, only the part that is needed is loaded into RAM.",
    "explainZh": "RAM 快但斷電就冇，而且每 bit 貴。二級儲存容量大、每 bit 平、斷電仍留住 OS、程式同檔案。開機先將要用嘅部分載入 RAM。"
  },
  {
    "id": "fmt-asm-def",
    "part": "formats",
    "source": "2425_1 Q12(a)",
    "stem": "What is an assembler?",
    "options": [
      {
        "id": "a",
        "text": "Software that translates an assembly program into object code (machine code)"
      },
      {
        "id": "b",
        "text": "A hardware divider inside the ALU"
      },
      {
        "id": "c",
        "text": "The ROM that stores the BIOS"
      },
      {
        "id": "d",
        "text": "A cache replacement policy"
      }
    ],
    "answer": "a",
    "explainEn": "An assembler is the translator for assembly language. It turns mnemonics, labels and operands into object code. It is not the CPU and it is not a cache policy.",
    "explainZh": "Assembler 係組譯器，將組合語言（助記符、標籤、運算元）譯成目的碼／機器碼。佢唔係 CPU，亦唔係快取策略。"
  },
  {
    "id": "fmt-faster",
    "part": "formats",
    "source": "2425_1 Q12(b)",
    "stem": "Which assembler is generally faster, and why?",
    "options": [
      {
        "id": "a",
        "text": "One-pass, because it scans the source once and need not write an intermediate file"
      },
      {
        "id": "b",
        "text": "Two-pass, because two scans always finish sooner than one"
      },
      {
        "id": "c",
        "text": "They take the same time, because both emit machine code"
      },
      {
        "id": "d",
        "text": "Whichever one is used for high-level languages"
      }
    ],
    "answer": "a",
    "explainEn": "One-pass is generally faster: one fewer full scan, and it can emit code immediately without an intermediate file. Two-pass pays for a first scan that only builds the symbol table.",
    "explainZh": "一般一趟較快：少掃一次，亦唔使寫中間檔，可以即時出碼。兩趟要先用一趟專門建符號表。"
  },
  {
    "id": "fmt-forward",
    "part": "formats",
    "source": "2425_1 Q12(b); 2526_2 C3(c)",
    "stem": "Which assembler handles forward references more reliably?",
    "options": [
      {
        "id": "a",
        "text": "Two-pass, because the first pass records every label address before code is emitted"
      },
      {
        "id": "b",
        "text": "One-pass, because it never looks at a label"
      },
      {
        "id": "c",
        "text": "Neither, because forward references are a cache problem"
      },
      {
        "id": "d",
        "text": "The linker, because assemblers cannot see labels"
      }
    ],
    "answer": "a",
    "explainEn": "A forward reference is a label used before it is defined. Two-pass collects every label in pass 1, then resolves them in pass 2. One-pass would have to back-patch, so forward references are its weak point.",
    "explainZh": "向前參考即係標籤用喺定義之前。兩趟第一遍先收集晒所有標籤地址，第二遍先出碼。一趟要事後 back-patch，所以向前參考係佢嘅弱點。"
  },
  {
    "id": "fmt-table",
    "part": "formats",
    "source": "2526_2 C3(c); 2526_1 C1(a)",
    "stem": "“Builds the symbol table on the first scan” and “uses an intermediate file” belong to which assembler?",
    "options": [
      {
        "id": "a",
        "text": "Two-pass"
      },
      {
        "id": "b",
        "text": "One-pass"
      },
      {
        "id": "c",
        "text": "A disassembler"
      },
      {
        "id": "d",
        "text": "The loader only"
      }
    ],
    "answer": "a",
    "explainEn": "Two-pass builds the symbol table first and may write an intermediate file between the passes. One-pass does a single scan and can generate object code during that scan, but it does not get a complete symbol table first.",
    "explainZh": "兩趟先建符號表，兩遍之間可以用中間檔。一趟只掃一次，掃描期間就可以出目的碼，但唔會先有完整符號表。"
  },
  {
    "id": "fmt-onepass-limit",
    "part": "formats",
    "source": "2526_1 C1(a); 2526_2 C3(c)",
    "stem": "Which feature is the classic limitation of a one-pass assembler?",
    "options": [
      {
        "id": "a",
        "text": "It cannot handle forward references cleanly"
      },
      {
        "id": "b",
        "text": "It cannot emit any machine code"
      },
      {
        "id": "c",
        "text": "It requires two intermediate files"
      },
      {
        "id": "d",
        "text": "It only translates high-level if statements"
      }
    ],
    "answer": "a",
    "explainEn": "Single scan, immediate code generation, and trouble with labels used before they are defined: that is one-pass. Two-pass is the one that resolves forward references cleanly.",
    "explainZh": "只掃一次、即時出碼、但標籤未定義就用到會有麻煩：呢個係一趟。向前參考處理得好嘅係兩趟。"
  },
  {
    "id": "fmt-three",
    "part": "formats",
    "source": "2526_1 C1(b)",
    "stem": "What kind of instruction is SUB Y, A, B, meaning Y ← A − B?",
    "options": [
      {
        "id": "a",
        "text": "Three-address"
      },
      {
        "id": "b",
        "text": "Zero-address"
      },
      {
        "id": "c",
        "text": "A BIOS command"
      },
      {
        "id": "d",
        "text": "A cache-mapping mode"
      }
    ],
    "answer": "a",
    "explainEn": "Three explicit operands make it a three-address instruction: the result Y and the two sources A and B. A two-address form has to overwrite one operand. A one-address form hides an operand in the accumulator. A zero-address form uses the stack.",
    "explainZh": "三個明確運算元，所以係三位址：結果 Y 同兩個來源 A、B。二位址要覆寫其中一個運算元。一位址將一個運算元藏喺累加器。零位址用堆疊。"
  },
  {
    "id": "fmt-convert",
    "part": "formats",
    "source": "2526_1 C1(c)",
    "stem": "Which two-address sequence implements SUB Y, A, B (Y ← A − B) without destroying A?",
    "options": [
      {
        "id": "a",
        "text": "MOV Y, A followed by SUB Y, B"
      },
      {
        "id": "b",
        "text": "MOV Y, B followed by SUB Y, A"
      },
      {
        "id": "c",
        "text": "SUB A, B followed by nothing else, leaving the result in A only"
      },
      {
        "id": "d",
        "text": "ADD Y, A, B"
      }
    ],
    "answer": "a",
    "explainEn": "Copy A into Y first, then subtract B from Y. Y becomes A − B, and A is unchanged. MOV Y, B then SUB Y, A computes B − A, which is the wrong sign. A two-address SUB A, B would overwrite A.",
    "explainZh": "先 MOV Y, A，再 SUB Y, B。Y 變成 A − B，A 唔會被破壞。如果先 MOV Y, B 再減 A，就會變成 B − A，符號反咗。"
  },
  {
    "id": "fmt-one-zero",
    "part": "formats",
    "source": "2526_1 C1; checklist address shapes",
    "stem": "LOAD D and ADD C, which use the accumulator as the implied operand, are which form? And a stack ADD that pops two values and pushes the sum?",
    "options": [
      {
        "id": "a",
        "text": "LOAD and ADD are one-address; the stack ADD is zero-address"
      },
      {
        "id": "b",
        "text": "Both are three-address"
      },
      {
        "id": "c",
        "text": "LOAD is zero-address and the stack ADD is three-address"
      },
      {
        "id": "d",
        "text": "Both are BIOS calls"
      }
    ],
    "answer": "a",
    "explainEn": "One-address instructions name one operand and use the AC for the other. Zero-address instructions name none: the operands sit on the stack, and ADD pops two values and pushes the result.",
    "explainZh": "一位址只寫一個運算元，另一個用 AC。零位址一個都唔寫，運算元喺堆疊；ADD 彈出兩個值，再壓入結果。"
  },
  {
    "id": "fmt-opcode-bits",
    "part": "formats",
    "source": "Midterm_test_Q_S3_2023 Q1(b); checklist opcode width",
    "stem": "A machine has 40 distinct instructions. How wide must the opcode field be?",
    "options": [
      {
        "id": "a",
        "text": "6 bits, because 2^5 = 32 is too small and 2^6 = 64 is enough"
      },
      {
        "id": "b",
        "text": "40 bits, one bit per instruction"
      },
      {
        "id": "c",
        "text": "5 bits, because you round log2(40) down"
      },
      {
        "id": "d",
        "text": "4 bits, the same as a hex digit"
      }
    ],
    "answer": "a",
    "explainEn": "Opcode width is ceil(log2 N), not N itself and not the floor. 2^6 = 64 covers 40 instructions; 2^5 = 32 does not. The same rule gives 7 bits for 100 instructions and 3 bits for 8.",
    "explainZh": "操作碼位數係 ceil(log2 N)，唔係 N 本身，亦唔好向下取整。2^6 = 64 先夠 40 條；2^5 = 32 唔夠。100 條要 7 位，8 條要 3 位。"
  },
  {
    "id": "fmt-two-pass-steps",
    "part": "formats",
    "source": "2021_2 Q4(b)",
    "stem": "What does each pass of a two-pass assembler do?",
    "options": [
      {
        "id": "a",
        "text": "Pass 1 records labels and the location counter in the symbol table. Pass 2 emits opcodes, operands and resolved addresses."
      },
      {
        "id": "b",
        "text": "Pass 1 emits the final binary. Pass 2 deletes the symbol table."
      },
      {
        "id": "c",
        "text": "Pass 1 runs the program. Pass 2 compiles C++."
      },
      {
        "id": "d",
        "text": "Both passes only check spelling"
      }
    ],
    "answer": "a",
    "explainEn": "Pass 1 starts the location counter and stores each label with its address. Pass 2 translates mnemonics to opcodes, fills operands and immediates, and looks labels up in the symbol table.",
    "explainZh": "第一遍用位置計數器記下每個標籤嘅地址。第二遍先將助記符譯成操作碼、填運算元同立即數，並用符號表解決標籤。"
  },
  {
    "id": "mem-temporal",
    "part": "memory",
    "source": "2122_2 Q3(a); 2324_2 Q15(a); 2223_3 Q4(a) (same paper as 2023_S3)",
    "stem": "A loop index is used again on every iteration. Which locality is that, and how does a cache exploit it?",
    "options": [
      {
        "id": "a",
        "text": "Temporal locality. Keep the recently used value in a faster level."
      },
      {
        "id": "b",
        "text": "Spatial locality. The index and a distant file are always neighbours."
      },
      {
        "id": "c",
        "text": "Neither. A cache only helps the hard disk."
      },
      {
        "id": "d",
        "text": "It is a pipeline data hazard, not a memory effect."
      }
    ],
    "answer": "a",
    "explainEn": "Temporal locality means something used recently is likely to be used again soon. A cache keeps that hot value close to the CPU. A loop index is the standard example.",
    "explainZh": "時間局部性即係啱啱用過嘅好快會再用。快取將呢啲熱資料留喺近 CPU 嘅一層。迴圈變數就係標準例子。"
  },
  {
    "id": "mem-spatial",
    "part": "memory",
    "source": "2425_2 Q13(c); 2324_2 Q15(a)",
    "stem": "An array is read in order, and the cache block size is two words. A miss on A[0] is followed by a hit on A[1]. Why?",
    "options": [
      {
        "id": "a",
        "text": "Spatial locality: fetching the block that holds A[0] also brings the neighbouring word A[1]."
      },
      {
        "id": "b",
        "text": "A[1] is a register, so memory is never involved."
      },
      {
        "id": "c",
        "text": "The second access is always a miss when the first one missed."
      },
      {
        "id": "d",
        "text": "LRU deletes A[1] as soon as A[0] arrives."
      }
    ],
    "answer": "a",
    "explainEn": "Spatial locality says nearby addresses are used soon. A block of two words means the miss on A[0] fills the block with A[0] and A[1], so the next access hits. On the 2425/2 trace that alternating pattern gives a hit rate of 0.5; the idea to remember is the neighbour in the block, not a new arithmetic drill.",
    "explainZh": "空間局部性即係附近地址好快會用到。塊大小係兩個字，A[0] 未命中會連 A[1] 一齊帶入，所以下一手命中。24/25 Sem 2 嗰條交替存取命中率係 0.5；要記嘅係「一塊帶埋隔離」，唔使另做一套計數。"
  },
  {
    "id": "mem-sram-dram",
    "part": "memory",
    "source": "2526_2 C1; checklist SRAM vs DRAM",
    "stem": "Which pairing is right?",
    "options": [
      {
        "id": "a",
        "text": "SRAM uses flip-flops, needs no refresh, and is used for cache. DRAM uses capacitors, needs refresh, and is main memory."
      },
      {
        "id": "b",
        "text": "DRAM is the fast cache, and SRAM must be refreshed every few milliseconds."
      },
      {
        "id": "c",
        "text": "Both keep their data with the power off."
      },
      {
        "id": "d",
        "text": "SRAM is programmed with ultraviolet light."
      }
    ],
    "answer": "a",
    "explainEn": "SRAM stores a bit in a flip-flop, so it is fast and does not need a refresh, at a higher cost per bit. That is why it is used for cache. DRAM stores charge on a capacitor, so it is denser and cheaper but must be refreshed. Both are volatile.",
    "explainZh": "SRAM 用正反器，快、唔使刷新，但每 bit 貴，所以用嚟做快取。DRAM 用電容，密而且平，但要刷新，用嚟做主記憶體。兩種都係揮發。"
  },
  {
    "id": "mem-volatile",
    "part": "memory",
    "source": "2526_1 C2(c); 2425_1 Q14(c)",
    "stem": "Of the ATmega328P memories Flash, SRAM and EEPROM, which one is volatile?",
    "options": [
      {
        "id": "a",
        "text": "SRAM"
      },
      {
        "id": "b",
        "text": "Flash"
      },
      {
        "id": "c",
        "text": "EEPROM"
      },
      {
        "id": "d",
        "text": "None of them; all three survive power-off"
      }
    ],
    "answer": "a",
    "explainEn": "SRAM holds runtime data, the stack and the heap, and it loses that data when power goes off. Flash holds the program and EEPROM holds a small non-volatile data store. Both of those keep their contents.",
    "explainZh": "SRAM 放執行時資料、堆疊同堆，斷電就冇。Flash 放程式，EEPROM 放少量非揮發資料，呢兩種斷電都留低。"
  },
  {
    "id": "mem-rom-family",
    "part": "memory",
    "source": "2526_2 C1; 2526_1 C2(d)",
    "stem": "Match the erasure method.",
    "options": [
      {
        "id": "a",
        "text": "ROM cannot be erased. PROM is one-time programmable. EPROM is erased by ultraviolet light, whole chip. EEPROM is erased electrically, by byte. Flash is erased electrically, by block or sector."
      },
      {
        "id": "b",
        "text": "EPROM is erased one byte at a time by a normal write, and Flash cannot be erased at all."
      },
      {
        "id": "c",
        "text": "PROM can be erased with ultraviolet light as often as needed."
      },
      {
        "id": "d",
        "text": "Flash is volatile and ROM is used as the CPU register file."
      }
    ],
    "answer": "a",
    "explainEn": "That is the ROM-family table. Mass-produced firmware is often mask ROM, or a factory Flash image: cheapest in volume, and a mistake means scrapping the chip. EEPROM is the small byte-erasable store. Flash is the MCU program memory.",
    "explainZh": "呢張就係 ROM 家族表。量產韌體多數用 mask ROM 或出廠 Flash：量大最平，寫錯就要報廢芯片。EEPROM 係按 byte 電擦嘅細儲存。Flash 係 MCU 程式記憶體，按塊擦。"
  },
  {
    "id": "mem-write",
    "part": "memory",
    "source": "NonCalc write policy; gap-check (lecture, not a recent numbered question)",
    "stem": "What is the difference between write-through and write-back?",
    "options": [
      {
        "id": "a",
        "text": "Write-through updates cache and main memory on every write. Write-back updates the cache only, and main memory can be stale until the line is flushed."
      },
      {
        "id": "b",
        "text": "Write-through never writes the cache. Write-back never writes memory."
      },
      {
        "id": "c",
        "text": "They are two names for LRU."
      },
      {
        "id": "d",
        "text": "Write-back is only used for ROM."
      }
    ],
    "answer": "a",
    "explainEn": "Write-through keeps cache and memory consistent on every store, at the cost of more memory traffic. Write-back marks the line dirty and writes memory later. Until that flush, main memory may hold an old value.",
    "explainZh": "直寫每次都同時更新快取同主記憶體，流量多，但兩邊一致。回寫只改快取，之後先寫回主記憶體；未 flush 之前主記憶體可以係舊值。"
  },
  {
    "id": "mem-params",
    "part": "memory",
    "source": "2223_2 Q3(b) (same paper as 2023_S2)",
    "stem": "Which definitions match access time, memory cycle time, and transfer rate?",
    "options": [
      {
        "id": "a",
        "text": "Access time: from the request until the data is available. Cycle time: the minimum gap between two accesses, including recovery. Transfer rate: how many bits or bytes move per second."
      },
      {
        "id": "b",
        "text": "Access time is the price per bit. Cycle time is the clock year. Transfer rate is the number of pins."
      },
      {
        "id": "c",
        "text": "All three are names for the cache hit rate."
      },
      {
        "id": "d",
        "text": "Cycle time is always shorter than access time, because recovery is free."
      }
    ],
    "answer": "a",
    "explainEn": "Access time ends when the data is there. Cycle time is longer when the memory needs a recovery gap before the next access. Transfer rate is throughput in bits or bytes per second. The 2022/23 paper accepted any two of these.",
    "explainZh": "存取時間計到資料準備好為止。週期時間包埋下一次存取之前嘅恢復時間，所以可以長過存取時間。傳輸率係每秒幾多 bit 或 byte。22/23 嗰題寫中任意兩個都給分。"
  },
  {
    "id": "mem-tradeoff",
    "part": "memory",
    "source": "2122_1 Q3(b)",
    "stem": "Why are CPU registers faster than main memory, and why are they not used for everything?",
    "options": [
      {
        "id": "a",
        "text": "They are the fastest, smallest and most expensive level. Speed, capacity and cost pull in opposite directions."
      },
      {
        "id": "b",
        "text": "Registers are slow but free, so programs should keep all data there."
      },
      {
        "id": "c",
        "text": "Main memory is faster than a register because it is larger."
      },
      {
        "id": "d",
        "text": "There is no trade-off; every level has the same speed and cost."
      }
    ],
    "answer": "a",
    "explainEn": "Closer to the CPU means faster, smaller and costlier. Registers win on access time because they are on the chip and tiny. They lose on capacity and on cost per bit, which is why bulk data stays in DRAM and on disk.",
    "explainZh": "越近 CPU 就越快、越細、越貴。暫存器喺晶片上，所以最快，但容量細、每 bit 貴，所以大量資料留喺 DRAM 同磁碟。"
  },
  {
    "id": "mem-hit",
    "part": "memory",
    "source": "2122_1 Q3(a); checklist hit and miss",
    "stem": "The CPU presents an address. What is a hit, and what is a miss?",
    "options": [
      {
        "id": "a",
        "text": "A hit means the word is found in that cache level. A miss means the block must be brought from the next level."
      },
      {
        "id": "b",
        "text": "A hit means the address was illegal. A miss means the ALU overflowed."
      },
      {
        "id": "c",
        "text": "A hit writes the disk. A miss clears the BIOS."
      },
      {
        "id": "d",
        "text": "Hit rate is always 1, because the cache is checked after main memory."
      }
    ],
    "answer": "a",
    "explainEn": "The cache is a small fast memory between the CPU and main memory. On a hit it supplies the data, often with no further bus traffic. On a miss the block is fetched from main memory into the cache and passed to the CPU. Hit rate is hits divided by accesses, and miss rate is 1 minus that.",
    "explainZh": "快取係 CPU 同主記憶體之間又細又快嘅一層。命中就由快取供應，好多時唔使再經匯流排。未命中就要由主記憶體搬成塊入快取再交俾 CPU。命中率係命中次數除以存取次數，未命中率係 1 減命中率。",
    "figure": "figures/cache-organization.png",
    "figureAlt": "Typical cache organization: the processor talks to a cache, with address and data buffers on the system bus."
  },
  {
    "id": "mem-mask",
    "part": "memory",
    "source": "2526_1 C2(d)",
    "stem": "A company will ship millions of identical microcontroller boards and the program will never be updated in the field. Which memory choice matches the usual answer?",
    "options": [
      {
        "id": "a",
        "text": "Mask ROM (or a factory-programmed Flash image): cheapest in volume, and a wrong image means scrapping the chip"
      },
      {
        "id": "b",
        "text": "SRAM, because the program must survive power-off"
      },
      {
        "id": "c",
        "text": "EEPROM erased by ultraviolet light before every boot"
      },
      {
        "id": "d",
        "text": "A hard disk inside the MCU package"
      }
    ],
    "answer": "a",
    "explainEn": "Mask ROM is factory-written. In large volume it is the cheap choice, and you cannot patch a single chip later. The 2025/26 Sem 1 key names mask ROM for this mass-production case.",
    "explainZh": "Mask ROM 出廠寫死。量大最平，之後唔可以逐粒改。25/26 Sem 1 嘅答案就係量產韌體用 mask ROM。"
  },
  {
    "id": "cache-fields",
    "part": "cache",
    "source": "1920_1_LA Q5; 1920_1 Q5",
    "stem": "A direct-mapped address is split into which three fields?",
    "options": [
      {
        "id": "a",
        "text": "Tag, line (index), and offset"
      },
      {
        "id": "b",
        "text": "Opcode, accumulator, and BIOS"
      },
      {
        "id": "c",
        "text": "Page, frame, and disk cylinder only"
      },
      {
        "id": "d",
        "text": "CPOL, CPHA, and SS"
      }
    ],
    "answer": "a",
    "explainEn": "Direct mapping uses tag, line and offset. The line picks exactly one cache slot. The tag is compared with the tag stored in that slot. The offset picks the byte or word inside the block. Fully associative drops the line field (tag and offset only). Set associative uses tag, set and offset.",
    "explainZh": "直接對映係 Tag、Line（行號）同 Offset。行號指定唯一一個槽，再比較標籤，偏移揀塊入面邊個字。全關聯冇行號，只得 tag 同 offset。組關聯係 tag、set 同 offset。"
  },
  {
    "id": "cache-direct-con",
    "part": "cache",
    "source": "1920_1 Q5",
    "stem": "This direct-mapped picture has four slots, and more than one main-memory block is wired to each slot. What is the drawback?",
    "options": [
      {
        "id": "a",
        "text": "Conflict misses: two blocks that want the same slot cannot both stay, even if other slots are free. The hardware is simple because only one tag is compared."
      },
      {
        "id": "b",
        "text": "Any block can occupy any slot, so every access searches the whole cache."
      },
      {
        "id": "c",
        "text": "The cache has no tags, so hits are impossible."
      },
      {
        "id": "d",
        "text": "Direct mapping uses LRU to choose among four ways in the slot."
      }
    ],
    "answer": "a",
    "explainEn": "Direct mapping is cheap: one index, one comparison. The cost is conflict. Block number mod number of lines fixes the slot, so a second block for that slot evicts the first. Associative mapping removes that by searching every tag, which costs more hardware. Set associative is the compromise.",
    "explainZh": "直接對映硬件簡單：一個索引、比較一個標籤。代價係衝突未命中。塊號 mod 行數決定槽，第二塊嚟就要踢走第一塊，即使其他槽係空。全關聯要搜全部標籤，硬件貴。組關聯係折衷。",
    "figure": "figures/direct-mapping.png",
    "figureAlt": "Direct-mapped cache with four slots. Each slot has valid, dirty and tag fields, and several main-memory blocks connect to each slot."
  },
  {
    "id": "cache-why-replace",
    "part": "cache",
    "source": "2425_2 Q13(a); 2526_2 C2(b)",
    "stem": "When is a replacement algorithm needed?",
    "options": [
      {
        "id": "a",
        "text": "On a miss, when the cache or the set is already full and some block must be evicted"
      },
      {
        "id": "b",
        "text": "On every hit, to move the word to disk"
      },
      {
        "id": "c",
        "text": "Only when the machine is powered on"
      },
      {
        "id": "d",
        "text": "Never for a fully associative cache"
      }
    ],
    "answer": "a",
    "explainEn": "If there is a free line, the missed block can be installed without a victim. Replacement chooses a victim only when the relevant set is full. Direct mapping has no choice: the index names the only possible line. LRU, FIFO and LFU are the three policies to recite when there is a choice. Random is the extra lecture name.",
    "explainZh": "有空行就可以直接放入。要踢人先至需要替換演算法，即係相關嗰組已經滿。直接對映冇得揀，索引已經指定唯一一行。有得揀時要背 LRU、FIFO、LFU。講義另外仲有 Random。"
  },
  {
    "id": "cache-which-policy",
    "part": "cache",
    "source": "2425_2 Q13(b); 2526_2 C2(b) Table 6",
    "stem": "Which replacement policy fits each job?",
    "options": [
      {
        "id": "a",
        "text": "Gaming console with strong temporal locality: LRU. Database of repeatedly queried records: LFU. A tiny controller where the logic must be cheap and the pattern is unpredictable: FIFO."
      },
      {
        "id": "b",
        "text": "Gaming: FIFO. Database: random. A minimal controller: LFU."
      },
      {
        "id": "c",
        "text": "All three jobs should use write-through instead of a replacement policy."
      },
      {
        "id": "d",
        "text": "LRU always evicts the most recently used block."
      }
    ],
    "answer": "a",
    "explainEn": "LRU evicts the block unused for the longest time, which suits textures and loop variables. LFU evicts the block used least often, which suits stable hot records. FIFO evicts the oldest arrival. It is simple, and it is the choice when implementation cost matters more than predicting the pattern.",
    "explainZh": "LRU 踢最耐冇用過嘅，適合遊戲材質同迴圈變數。LFU 踢用得最少次嘅，適合長期熱門嘅資料庫紀錄。FIFO 踢最早入嚟嘅，電路簡單，適合唔使預測存取模式、又要慳硬件嘅系統。"
  },
  {
    "id": "cache-lru-trace",
    "part": "cache",
    "source": "2526_2 C2(b); checklist 3-block LRU trace",
    "stem": "A fully associative cache holds 3 blocks. The reference string is 1, 2, 3, 1, 4, 2, 5, 1. LRU keeps the least recently used block on the left. How many hits are there?",
    "options": [
      {
        "id": "a",
        "text": "1 hit and 7 misses"
      },
      {
        "id": "b",
        "text": "4 hits and 4 misses"
      },
      {
        "id": "c",
        "text": "8 hits"
      },
      {
        "id": "d",
        "text": "0 hits, because LRU never hits"
      }
    ],
    "answer": "a",
    "explainEn": "Walk it with the left end as the victim. Miss 1 → {1}. Miss 2 → {1, 2}. Miss 3 → {1, 2, 3}. Hit 1 → {2, 3, 1}. Miss 4 evicts 2 → {3, 1, 4}. Miss 2 evicts 3 → {1, 4, 2}. Miss 5 evicts 1 → {4, 2, 5}. Miss 1 evicts 4 → {2, 5, 1}. Only the second visit to 1 was a hit. Hit rate 1/8. This is the one trace the checklist says to recite, not a general arithmetic paper.",
    "explainZh": "左邊當受害者。1 未中 {1}；2 未中 {1,2}；3 未中 {1,2,3}；1 命中變成 {2,3,1}；4 踢 2 → {3,1,4}；2 踢 3 → {1,4,2}；5 踢 1 → {4,2,5}；1 踢 4 → {2,5,1}。只有第二次見到 1 先命中，即 1 次命中、7 次未中。命中率 1/8。呢條係清單要默嘅追蹤，唔係另一套進制計數。"
  },
  {
    "id": "cache-names",
    "part": "cache",
    "source": "2223_1 Q3(a); 2324_1 Q3(b)",
    "stem": "What are the three mapping techniques, and the three usual replacement algorithms?",
    "options": [
      {
        "id": "a",
        "text": "Direct, associative, and set associative. LRU, FIFO, and LFU."
      },
      {
        "id": "b",
        "text": "SPI, I²C, and USB. Read, Write, and Test."
      },
      {
        "id": "c",
        "text": "PROM, EPROM, and EEPROM. Boot, login, and halt."
      },
      {
        "id": "d",
        "text": "Only direct mapping exists, and it uses best-fit."
      }
    ],
    "answer": "a",
    "explainEn": "Recite both triples. Mapping decides which line may hold a block. Replacement decides who leaves when that place is full. Random is an extra replacement name, not one of the three you lead with.",
    "explainZh": "兩組都要默得出。對映決定一塊可以放邊行。替換決定滿咗之後邊個走。Random 係額外名稱，唔係首先要講嘅三個。"
  },
  {
    "id": "io-three",
    "part": "io",
    "source": "2324_2 Q15(b); 2223_2 Q4(a) (same paper as 2023_S2); 2526_2 C3(a)",
    "stem": "Which row matches the three I/O techniques?",
    "options": [
      {
        "id": "a",
        "text": "Programmed I/O: CPU polls, no interrupt, CPU moves each word. Interrupt-driven: CPU does other work until an interrupt, but the CPU still moves each word. DMA: the controller moves the block, and the CPU is interrupted when it finishes."
      },
      {
        "id": "b",
        "text": "Programmed I/O uses DMA. Interrupt-driven never tells the CPU. DMA polls in a tight loop."
      },
      {
        "id": "c",
        "text": "All three move every word in the ISR."
      },
      {
        "id": "d",
        "text": "DMA is software polling under another name."
      }
    ],
    "answer": "a",
    "explainEn": "The comparison axes are who moves the word, whether an interrupt is used, and how free the CPU is. Programmed I/O busy-waits. Interrupt-driven removes the wait but not the per-word work. DMA removes the per-word work. DCA goes further for very fast network traffic by aiming the data at the last-level cache.",
    "explainZh": "比較三軸：邊個搬每個字、用唔用中斷、CPU 有幾得閒。程式控制係忙等。中斷驅動唔使等，但每個字仍然要 CPU 搬。DMA 連每個字都唔使 CPU 搬。DCA 再進一步，為極高速網路將資料直接放入最後層快取。"
  },
  {
    "id": "io-matrix",
    "part": "io",
    "source": "2526_1 C3(a); 2526_2 C3(a) Table 9",
    "stem": "A word-bank table classifies I/O by the path and by interrupts. Which matching is right?",
    "options": [
      {
        "id": "a",
        "text": "Through the processor and no interrupts: programmed I/O. Through the processor with interrupts: interrupt-driven I/O. Directly between I/O and memory, with an interrupt: DMA."
      },
      {
        "id": "b",
        "text": "Through the processor and no interrupts: DMA. Direct to memory: programmed I/O."
      },
      {
        "id": "c",
        "text": "Any path with an interrupt is called programmed I/O."
      },
      {
        "id": "d",
        "text": "Direct to memory with no CPU at all, even for setup, is the definition of programmed I/O."
      }
    ],
    "answer": "a",
    "explainEn": "That 2-by-2 is the recent table. The same papers describe CPU involvement as full for programmed I/O (polling / busy-wait), minimal for interrupt-driven I/O, and none during the transfer for DMA.",
    "explainZh": "呢個 2×2 就係近屆嗰張表。程式控制係輪詢／忙等，CPU 全程參與；中斷驅動參與少；DMA 喺傳送期間 CPU 唔使搬資料。"
  },
  {
    "id": "io-apps",
    "part": "io",
    "source": "2425_2 Q14(a); 2526_1 C3(b)",
    "stem": "Which device uses which technique?",
    "options": [
      {
        "id": "a",
        "text": "A sensor polled every 1 ms: programmed I/O. One key press: interrupt-driven. A large disk-to-memory copy: DMA. High-rate network packets: DCA."
      },
      {
        "id": "b",
        "text": "The keyboard should use DMA for every key, and the disk should busy-wait."
      },
      {
        "id": "c",
        "text": "DCA is the right choice for a single slow button."
      },
      {
        "id": "d",
        "text": "Programmed I/O is required for every hard-disk transfer."
      }
    ],
    "answer": "a",
    "explainEn": "Match the rate and the size. A steady 1 ms poll can be a programmed loop. A rare key should interrupt. A big block belongs to DMA. Packets at network speeds are the DCA case, because even DMA still drags the data through DRAM and knocks cache lines out.",
    "explainZh": "睇速率同塊有幾大。每 1 ms 固定輪詢可以用程式控制。一吓按鍵應該用中斷。大塊磁碟傳送用 DMA。極高速封包先至係 DCA，因為普通 DMA 仍然要寫入 DRAM，會打散快取。"
  },
  {
    "id": "io-dca",
    "part": "io",
    "source": "2425_2 Q14(b); NonCalc PP-C22",
    "stem": "How does Direct Cache Access reduce CPU load compared with ordinary DMA for network packets?",
    "options": [
      {
        "id": "a",
        "text": "The NIC places packet data in the CPU’s last-level cache, so the CPU hits in cache instead of missing back to DRAM."
      },
      {
        "id": "b",
        "text": "DCA turns the NIC off so the CPU has less work."
      },
      {
        "id": "c",
        "text": "DCA makes the CPU copy every byte in a polling loop."
      },
      {
        "id": "d",
        "text": "DCA replaces the program counter with the disk controller."
      }
    ],
    "answer": "a",
    "explainEn": "Ordinary DMA writes DRAM and invalidates cache lines, so the core stalls on misses when it reads the packet. DCA delivers the packet into the shared LLC. There is no DRAM round trip for that data, and the core can hit immediately. The motivation is rates DMA does not scale to, such as 10/100 Gbit Ethernet.",
    "explainZh": "普通 DMA 寫入 DRAM 並令快取行失效，CPU 之後讀封包就會 miss。DCA 將封包直接放入共用嘅最後層快取，唔使兜一圈 DRAM，CPU 可以即刻命中。動機係 DMA 應付唔到嘅極高網路速率。"
  },
  {
    "id": "io-commands",
    "part": "io",
    "source": "2324_2 Q15(c); 2425_2_LA Q15(a); 2526_2 C3(b)",
    "stem": "An I/O module can receive four commands. What does Test do?",
    "options": [
      {
        "id": "a",
        "text": "It checks status conditions of the module or the peripheral."
      },
      {
        "id": "b",
        "text": "It transfers a data word from the peripheral into the module buffer."
      },
      {
        "id": "c",
        "text": "It takes a word from the data bus and sends it to the peripheral."
      },
      {
        "id": "d",
        "text": "It is another name for DMA setup."
      }
    ],
    "answer": "a",
    "explainEn": "The four commands are Control, Test, Read and Write. Control activates a peripheral and tells it what to do. Test checks status. Read brings peripheral data into the module buffer. Write takes a word from the data bus and sends it out to the peripheral.",
    "explainZh": "四個命令係 Control、Test、Read、Write。Control 啟動周邊並話佢做咩。Test 查狀態。Read 將周邊資料讀入模組緩衝。Write 由資料匯流排攞一個字再送去周邊。"
  },
  {
    "id": "io-five",
    "part": "io",
    "source": "2122_1 Q4(a); 2526_1 C3(c)",
    "stem": "A parity error is reported, and a word is held while a slow device catches up. Which two I/O-module functions are those?",
    "options": [
      {
        "id": "a",
        "text": "Error detection, and data buffering"
      },
      {
        "id": "b",
        "text": "Only processor communication, twice"
      },
      {
        "id": "c",
        "text": "BIOS boot, and cache mapping"
      },
      {
        "id": "d",
        "text": "Opcode decode, and branch prediction"
      }
    ],
    "answer": "a",
    "explainEn": "The five functions are control and timing, processor communication, device communication, data buffering, and error detection. Holding a word for a slow device is buffering. Reporting parity is error detection. A WRITE issued by the CPU is processor communication. A handshake with the peripheral is device communication.",
    "explainZh": "五大功能係控制與時序、處理器通訊、裝置通訊、資料緩衝、錯誤偵測。暫存一個字等慢裝置，就係緩衝。報告同位錯誤，就係錯誤偵測。CPU 發出 WRITE 係處理器通訊。同周邊握手係裝置通訊。"
  },
  {
    "id": "io-burden",
    "part": "io",
    "source": "2425_1 Q15(a)(ii)",
    "stem": "How does the I/O module reduce the CPU’s burden when talking to a device?",
    "options": [
      {
        "id": "a",
        "text": "It hides device-specific signals behind a uniform bus interface, buffers between a fast CPU and a slow device, and takes on timing and error checking."
      },
      {
        "id": "b",
        "text": "It forces the CPU to bit-bang every wire with no buffering."
      },
      {
        "id": "c",
        "text": "It removes the need for addresses, data and control."
      },
      {
        "id": "d",
        "text": "It executes the user program in place of the CPU."
      }
    ],
    "answer": "a",
    "explainEn": "Three ideas: hardware abstraction, speed matching by buffering, and offloading control and error detection. The CPU sees registers on the system bus instead of the raw device.",
    "explainZh": "三點：硬件抽象、用緩衝配合速度、以及將時序同錯誤檢查交俾模組。CPU 只係見到系統匯流排上嘅暫存器，唔使直接搞裝置嘅每條線。"
  },
  {
    "id": "io-isolated",
    "part": "io",
    "source": "Checklist isolated vs memory-mapped; 2021_1 Q4(d)",
    "stem": "The CPU uses an ordinary load from address 0xF0004 to read a device status register. Which scheme is that?",
    "options": [
      {
        "id": "a",
        "text": "Memory-mapped I/O"
      },
      {
        "id": "b",
        "text": "Isolated I/O"
      },
      {
        "id": "c",
        "text": "DMA"
      },
      {
        "id": "d",
        "text": "NRZI"
      }
    ],
    "answer": "a",
    "explainEn": "Memory-mapped I/O puts devices in the same address space as memory and uses ordinary loads and stores. Isolated I/O has a separate address space and special IN/OUT instructions, with separate read and write control lines. The advantage of memory-mapped I/O is that the full instruction set can touch a device.",
    "explainZh": "記憶體對映 I/O 將裝置放喺同一個地址空間，用普通 load／store。獨立 I/O 有自己嘅地址空間同專用 IN／OUT，讀寫控制線分開。記憶體對映嘅好處係成套指令都可以操作裝置。"
  },
  {
    "id": "io-drawbacks",
    "part": "io",
    "source": "2223_2 Q4(a)(ii) (same paper as 2023_S2); 2122_1 Q5(a); 2425_2 Q14(d)",
    "stem": "What are the two inherent drawbacks of CPU-managed I/O, and what removes them for a large block?",
    "options": [
      {
        "id": "a",
        "text": "The transfer rate is limited by how fast the CPU can test and service the device, and the CPU spends several instructions on every word. DMA is the way out."
      },
      {
        "id": "b",
        "text": "The drawbacks are too much cache and too little ROM. The fix is to disable interrupts forever."
      },
      {
        "id": "c",
        "text": "CPU-managed I/O is faster than DMA for huge blocks, so nothing needs to change."
      },
      {
        "id": "d",
        "text": "The only drawback is the colour of the bus diagram."
      }
    ],
    "answer": "a",
    "explainEn": "Programmed I/O busy-waits. Interrupt-driven I/O stops the waiting, but the CPU still executes a service routine for every word, and each interrupt saves and restores PC, PSW and registers. That overhead is why a large transfer moves to DMA.",
    "explainZh": "程式控制會忙等。中斷驅動唔使等，但每個字仍然要跑一段服務程序，而且每次中斷都要保存同還原 PC、PSW 同暫存器。所以大塊傳送改由 DMA 負責。"
  },
  {
    "id": "io-lines-vs-poll",
    "part": "io",
    "source": "2425_2 Q14(c)",
    "stem": "Two ways to tell which device raised an interrupt are multiple interrupt lines and software polling. Which comparison is right?",
    "options": [
      {
        "id": "a",
        "text": "Multiple lines identify the device immediately and make fixed priorities easy, but they spend one CPU pin per device. Software polling shares one line and walks status registers in the ISR, which is cheap in pins and slow when many devices are attached."
      },
      {
        "id": "b",
        "text": "Software polling is always faster and needs one pin per device."
      },
      {
        "id": "c",
        "text": "Multiple lines are a pure software loop with no extra pins."
      },
      {
        "id": "d",
        "text": "Both methods require DMA before the device can be identified."
      }
    ],
    "answer": "a",
    "explainEn": "Multiple interrupt lines are the fast, pin-hungry method. Software polling is the flexible, slow method: one shared line, and the ISR asks each device in priority order. This contrast is a recent gap that the short checklist did not list.",
    "explainZh": "多條中斷線認裝置最快，但每個裝置用一隻 CPU 腳。軟件輪詢大家共用一條線，ISR 按優先次序逐個查狀態，腳位少，裝置多就慢。呢個對比係近屆缺口，短清單冇列出。"
  },
  {
    "id": "irq-classes",
    "part": "interrupt",
    "source": "2223_1 Q2(b); checklist interrupt classes",
    "stem": "A divide-by-zero, a timer tick, a finished disk transfer, and a memory parity error are which interrupt classes, in that order?",
    "options": [
      {
        "id": "a",
        "text": "Program, timer, I/O, hardware failure"
      },
      {
        "id": "b",
        "text": "I/O, program, DMA, BIOS"
      },
      {
        "id": "c",
        "text": "Hardware failure, I/O, program, timer"
      },
      {
        "id": "d",
        "text": "All four are timer interrupts"
      }
    ],
    "answer": "a",
    "explainEn": "Program interrupts come from the instruction itself: overflow, divide-by-zero, an illegal opcode, a bad address. Timer interrupts come from an on-chip timer. I/O interrupts come from a controller. Hardware-failure interrupts cover power loss and parity errors. Interrupts exist because devices are far slower than the CPU.",
    "explainZh": "程式中斷來自指令本身：溢位、除零、非法操作碼、錯誤地址。計時器中斷來自片上計時器。I/O 中斷來自控制器。硬件故障包括斷電同同位錯誤。用中斷係因為裝置遠慢過 CPU。"
  },
  {
    "id": "irq-steps",
    "part": "interrupt",
    "source": "Checklist interrupt handling; 2122_2 Q2",
    "stem": "After the current instruction, a pending interrupt is handled in which order?",
    "options": [
      {
        "id": "a",
        "text": "Save PC and PSW, load the ISR address into the PC, run the ISR, then restore state and resume"
      },
      {
        "id": "b",
        "text": "Clear the disk, then reboot"
      },
      {
        "id": "c",
        "text": "Increment the PC and ignore the interrupt line"
      },
      {
        "id": "d",
        "text": "Write the ISR into the keyboard scan code"
      }
    ],
    "answer": "a",
    "explainEn": "Check for a pending interrupt only after the current instruction finishes. Push PC and PSW, point the PC at the ISR, run it, then restore and continue the interrupted program.",
    "explainZh": "做完而家呢條指令先檢查有冇中斷。將 PC 同 PSW 壓入堆疊，PC 改去 ISR 起始地址，跑完再還原，返去原本程式。"
  },
  {
    "id": "irq-x",
    "part": "interrupt",
    "source": "2425_1 Q15(b)",
    "stem": "On this interrupt-driven flowchart, the dashed mark X leaves the “Issue Read” box. What does X stand for?",
    "options": [
      {
        "id": "a",
        "text": "Do something else: after issuing Read, the CPU runs other work instead of busy-waiting"
      },
      {
        "id": "b",
        "text": "Write the word to memory"
      },
      {
        "id": "c",
        "text": "DMA copies the whole file with no CPU setup"
      },
      {
        "id": "d",
        "text": "The device reports an error and the transfer is abandoned"
      }
    ],
    "answer": "a",
    "explainEn": "X is the side path. The CPU has told the I/O module to read, and it goes off to other instructions. It does not spin on the status register. The mark is only a dashed arrow on the paper; the words “do something else” are the reading used in the notes for this exact figure.",
    "explainZh": "X 係旁邊嗰條路。CPU 已經叫 I/O 模組去讀，然後自己去做其他指令，唔會喺狀態暫存器度空轉。圖上只得一條虛線；「做其他工作」係呢張圖嘅標準讀法。",
    "figure": "figures/irq-flowchart.png",
    "figureAlt": "Interrupt-driven I/O flowchart. Issue Read has dashed mark X. Read status has dashed mark Y. Box Z is annotated CPU to memory."
  },
  {
    "id": "irq-y",
    "part": "interrupt",
    "source": "2425_1 Q15(b)",
    "stem": "On the same flowchart, dashed mark Y points at “Read status of I/O module”. What is Y?",
    "options": [
      {
        "id": "a",
        "text": "The interrupt from the I/O module when the data is ready, which brings the CPU back to read status"
      },
      {
        "id": "b",
        "text": "The CPU busy-waiting in a poll loop"
      },
      {
        "id": "c",
        "text": "The final store of the word into memory"
      },
      {
        "id": "d",
        "text": "A reset of the BIOS"
      }
    ],
    "answer": "a",
    "explainEn": "Y is the interrupt, not the status read itself. The status read is the next box: once the device interrupts, the CPU reads status, checks it, and on Ready takes the word (I/O → CPU). Do not call Y a busy-wait. That would be programmed I/O, which this chart is not.",
    "explainZh": "Y 係中斷，唔係「讀狀態」本身。讀狀態係下一格：裝置中斷之後，CPU 先讀狀態、檢查，Ready 先將個字由 I/O 讀入 CPU。唔好將 Y 當成忙等，那就變成程式控制 I/O。",
    "figure": "figures/irq-flowchart.png",
    "figureAlt": "The same interrupt-driven flowchart, with mark Y on the read-status box."
  },
  {
    "id": "irq-z",
    "part": "interrupt",
    "source": "2425_1 Q15(b)",
    "stem": "The box marked Z is annotated “CPU → memory”. What happens there?",
    "options": [
      {
        "id": "a",
        "text": "The CPU writes the word it just read into main memory"
      },
      {
        "id": "b",
        "text": "The I/O module issues the original Read command"
      },
      {
        "id": "c",
        "text": "The CPU does unrelated work and ignores the device"
      },
      {
        "id": "d",
        "text": "The transfer ends and the next instruction runs, even if more words remain"
      }
    ],
    "answer": "a",
    "explainEn": "Z is the store. The word has already moved from the I/O module into the CPU. Z writes it to memory. If Done is No, the chart loops back and issues the next Read. If Done is Yes, execution continues at the next instruction.",
    "explainZh": "Z 係寫入。個字已經由 I/O 模組讀入 CPU，Z 再將佢寫入主記憶體。Done 係 No 就返回再發下一次 Read；Yes 就去做下一條指令。",
    "figure": "figures/irq-flowchart.png",
    "figureAlt": "Box Z on the interrupt-driven flowchart, annotated CPU to memory, followed by the Done decision."
  },
  {
    "id": "irq-keyboard",
    "part": "interrupt",
    "source": "2223_2 Q1(a) (same paper as 2023_S2); checklist keyboard path; 2324_1 Q5(a)",
    "stem": "A key is pressed and the letter later appears. Which order is right?",
    "options": [
      {
        "id": "a",
        "text": "Keypress, scan code, I/O module, OS interrupt, Unicode to the app, glyph, GPU, screen"
      },
      {
        "id": "b",
        "text": "The keyboard transmits the finished letter A straight to the screen, skipping the OS"
      },
      {
        "id": "c",
        "text": "The GPU creates the scan code, then the keyboard displays it"
      },
      {
        "id": "d",
        "text": "Unicode is generated inside the key switch, before any scan code"
      }
    ],
    "answer": "a",
    "explainEn": "The keyboard does not output the letter “A”. It closes a switch and its controller emits a scan code. That code reaches an I/O module over USB or Bluetooth. The OS, usually via an interrupt, turns the scan code into Unicode for the active application. The app builds a glyph and the GPU puts it on the screen. A shorter three-event version is: the keyboard interrupts, the handler reads the scan code into a buffer, and the OS delivers the character and resumes.",
    "explainZh": "鍵盤唔會直接輸出字母 A。開關閉合之後，鍵盤控制器產生掃描碼，經 USB 或藍牙去 I/O 模組。OS 通常靠中斷收到，再按鍵盤佈局轉成 Unicode 交俾應用程式。應用程式造出字形，GPU 先顯示上螢幕。短版三步係：鍵盤中斷、處理程序將掃描碼讀入緩衝、OS 將字元交俾程式再繼續。"
  },
  {
    "id": "irq-scan",
    "part": "interrupt",
    "source": "Checklist keyboard step 2",
    "stem": "At the moment the keyboard controller has just produced its bit pattern, what exists?",
    "options": [
      {
        "id": "a",
        "text": "A scan code, not yet the character “A”"
      },
      {
        "id": "b",
        "text": "A Unicode character already drawn on the monitor"
      },
      {
        "id": "c",
        "text": "A DMA transfer of a disk block"
      },
      {
        "id": "d",
        "text": "The BIOS boot sector"
      }
    ],
    "answer": "a",
    "explainEn": "Step 2 is only a scan code. Unicode comes later, when the OS applies the keyboard layout. Skipping the I/O module or the GPU is the other usual miss.",
    "explainZh": "第二步只係掃描碼。Unicode 要等 OS 按鍵盤佈局先至出現。另一個常見錯係漏咗 I/O 模組或者 GPU。"
  },
  {
    "id": "emb-def",
    "part": "embedded",
    "source": "2122_1 Q1(a); 2122_2 Q1(a); 2223_1 Q1(a)",
    "stem": "Which sentence is the embedded-system test used on the recent papers?",
    "options": [
      {
        "id": "a",
        "text": "Dedicated hardware and software, built into a larger device, that senses, processes and acts for one fixed purpose"
      },
      {
        "id": "b",
        "text": "Any program that runs on a desktop operating system"
      },
      {
        "id": "c",
        "text": "A passive tank or pipe with no processor"
      },
      {
        "id": "d",
        "text": "A general-purpose computer that can run whatever software the user installs"
      }
    ],
    "answer": "a",
    "explainEn": "Sense, process, act, for a fixed job, inside a larger product. A microcontroller plus sensors, actuators and software is the usual shape. A PC operating system fails the test because the PC is general-purpose. A rooftop water tank fails because nothing is computing.",
    "explainZh": "嵌入式係專用硬件加軟件，裝喺更大嘅裝置入面，為一個固定目的做感應、處理、行動。典型係微控制器加感測器、致動器同軟件。PC 嘅作業系統唔算，因為部機係通用。天台水箱亦唔算，因為冇處理器。"
  },
  {
    "id": "emb-yes-no",
    "part": "embedded",
    "source": "2324_2 Q14(b); 2425_1 Q14(b); 2425_2_LA Q14(b)",
    "stem": "Which list is entirely embedded systems?",
    "options": [
      {
        "id": "a",
        "text": "Smart thermostat, microwave with preset programs, pacemaker, intelligent traffic light"
      },
      {
        "id": "b",
        "text": "The operating system on a PC, a rooftop water tank, and the software that manages a desktop games console"
      },
      {
        "id": "c",
        "text": "Only the water tank and the PC operating system"
      },
      {
        "id": "d",
        "text": "A compiler, a web browser, and a text editor on a laptop"
      }
    ],
    "answer": "a",
    "explainEn": "Yes: thermostat, microwave, flight-management system, pacemaker, fitness tracker, coffee maker, in-dash navigation, insulin pump, intelligent traffic light. No: PC operating system, rooftop water tank, and the software that merely manages a general-purpose games console.",
    "explainZh": "算：智能恆溫器、微波爐、飛行管理系統、起搏器、手環、咖啡機、車載導航、胰島素泵、智能交通燈。唔算：PC 作業系統、天台水箱、以及只係管理一部通用遊戲機嘅軟件。"
  },
  {
    "id": "emb-power",
    "part": "embedded",
    "source": "2324_2 Q14(a); 2425_2_LA Q14(a)",
    "stem": "A battery-powered design has to recite three challenges. Which set is the one in the notes?",
    "options": [
      {
        "id": "a",
        "text": "Battery life because power scales with C V² f; wake-up latency versus real-time deadlines; and tight size, memory and cost"
      },
      {
        "id": "b",
        "text": "Adding a discrete GPU, raising the supply to 48 V, and storing the program only on a hard disk"
      },
      {
        "id": "c",
        "text": "Choosing a faster desktop OS, a larger monitor, and a mechanical keyboard"
      },
      {
        "id": "d",
        "text": "Only the colour of the enclosure"
      }
    ],
    "answer": "a",
    "explainEn": "Power is proportional to C V² f, so voltage hurts most; the usual replies are a low-voltage MCU, deep sleep, and duty-cycled peripherals. Sleep and clock scaling add wake-up delay, and the deadlines still have to be met. The third pressure is a small board and a small memory, on the order of a couple of kilobytes of SRAM and a few tens of kilobytes of Flash, so the code has to stay lean.",
    "explainZh": "功率正比於 C V² f，所以電壓影響最大；對策係低電壓 MCU、深睡眠、周邊輪流開關。但睡眠同降頻會加長喚醒時間，仍然要趕得及實時期限。第三個壓力係板細、記憶體細，例如大約 2 KB SRAM 同 32 KB Flash，程式要保持精簡。"
  },
  {
    "id": "emb-steps",
    "part": "embedded",
    "source": "2324_1 Q2(a)",
    "stem": "The DC-fan paper lists a five-step design plan. Which order matches it?",
    "options": [
      {
        "id": "a",
        "text": "System requirements, input/output functions, power requirement and specifications, functions, processing"
      },
      {
        "id": "b",
        "text": "Processing first, then requirements, and power is ignored"
      },
      {
        "id": "c",
        "text": "Only a schematic, with no requirements"
      },
      {
        "id": "d",
        "text": "Compile, link, locate, boot, halt"
      }
    ],
    "answer": "a",
    "explainEn": "The 2023/24 Sem 1 fan question gives that order: I system requirements, II input/output functions, III power requirement and specifications, IV functions, V processing. The plant-watering paper uses a related header list: requirements, specifications, hardware and software functioning, and irrigation-system functioning.",
    "explainZh": "23/24 Sem 1 風扇題嘅次序係：系統需求、輸入輸出功能、電源需求同規格、功能、處理。澆水系統嗰題用另一組標題：需求、規格、硬件同軟件功能、灌溉系統功能。"
  },
  {
    "id": "emb-sensor",
    "part": "embedded",
    "source": "2425_2 Q12; 2526_1 B2; checklist sensor vs actuator",
    "stem": "A push-button and an LED are used. Which is the sensor, and which call reads it?",
    "options": [
      {
        "id": "a",
        "text": "The button is a sensor, read with digitalRead. The LED is an actuator, driven with digitalWrite."
      },
      {
        "id": "b",
        "text": "The LED is a sensor because it is connected to a pin."
      },
      {
        "id": "c",
        "text": "Both are actuators, so both use analogWrite only."
      },
      {
        "id": "d",
        "text": "The button is read with myServo.write."
      }
    ],
    "answer": "a",
    "explainEn": "Sensors are inputs: button, accelerometer, LDR, ultrasonic, PIR, soil probe. Actuators are outputs: LED, servo, motor, buzzer, vibration motor. digitalRead returns HIGH or LOW. digitalWrite drives a pin HIGH or LOW. A servo uses attach in setup and write with an angle.",
    "explainZh": "感測器係輸入：按鈕、加速度計、光敏、超聲波、PIR、泥土探針。致動器係輸出：LED、舵機、馬達、蜂鳴器、震動馬達。digitalRead 只回 HIGH 或 LOW。digitalWrite 將腳位拉高或拉低。舵機喺 setup 用 attach，再用 write 寫角度。"
  },
  {
    "id": "emb-analog",
    "part": "embedded",
    "source": "2526_2 B2(b); 2526_1 B2",
    "stem": "A soil-moisture voltage varies continuously and the sketch compares it with 600 and 800. Why analogRead, not digitalRead?",
    "options": [
      {
        "id": "a",
        "text": "analogRead uses the 10-bit ADC and returns 0 to 1023 for about 0 V to 5 V. digitalRead can only say HIGH or LOW, so it cannot test those thresholds."
      },
      {
        "id": "b",
        "text": "digitalRead returns 0 to 1023 and analogRead returns only HIGH or LOW."
      },
      {
        "id": "c",
        "text": "analogRead is only legal on digital pin 13."
      },
      {
        "id": "d",
        "text": "The ADC is 8-bit and returns 0 to 255, which is analogWrite’s range."
      }
    ],
    "answer": "a",
    "explainEn": "digitalRead is for switches. analogRead is for a voltage that moves through many levels. The Uno ADC is 10-bit, so the counts run from 0 to 1023. analogWrite is a different function: PWM duty from 0 to 255.",
    "explainZh": "digitalRead 用嚟讀開關。analogRead 用嚟讀連續電壓。Uno 嘅 ADC 係 10 位，讀數 0 到 1023。analogWrite 係另一回事：PWM 佔空比 0 到 255。"
  },
  {
    "id": "emb-while",
    "part": "embedded",
    "source": "2526_2 B2(c); 2425_2 Q12(b); 2526_1 B2(b)",
    "stem": "A buzzer must sound while moistureValue stays above 800. The sketch uses while (moistureValue > 800). What else has to be true?",
    "options": [
      {
        "id": "a",
        "text": "analogRead must run again inside the loop, or moistureValue never changes and the loop never ends"
      },
      {
        "id": "b",
        "text": "The variable must not be read again, or the ADC will break"
      },
      {
        "id": "c",
        "text": "delay must be deleted, because delay ignores milliseconds"
      },
      {
        "id": "d",
        "text": "The test should use digitalRead so the threshold 800 still works"
      }
    ],
    "answer": "a",
    "explainEn": "The loop condition uses the variable, not the pin. If you never assign analogRead back into moistureValue, the number stays above 800 forever. A blink uses digitalWrite HIGH, delay(500), digitalWrite LOW, delay(500). delay takes milliseconds, so 500 is half a second.",
    "explainZh": "while 睇嘅係個變數，唔係隻腳。如果迴圈入面冇再 analogRead 寫返 moistureValue，個數永遠大過 800，就跳唔出。閃燈係 digitalWrite HIGH、delay(500)、digitalWrite LOW、delay(500)。delay 嘅單位係毫秒，500 即半秒。"
  },
  {
    "id": "emb-uno",
    "part": "embedded",
    "source": "Checklist Arduino facts; 2425_1 Q14(c); 2526_1 C2",
    "stem": "Which facts belong to the Arduino Uno and its ATmega328P?",
    "options": [
      {
        "id": "a",
        "text": "ATmega328P, Harvard split of program and data memory, 32 × 8-bit registers, 16 MHz, 14 digital pins of which 6 do PWM, 6 analog inputs, Flash + SRAM + EEPROM"
      },
      {
        "id": "b",
        "text": "An x86 desktop CPU, one shared von Neumann memory, and no ADC"
      },
      {
        "id": "c",
        "text": "8-bit program counter only, and PWM on every analog pin A0 to A5"
      },
      {
        "id": "d",
        "text": "The program is stored in SRAM, and Flash is the volatile stack"
      }
    ],
    "answer": "a",
    "explainEn": "Those are the recite-once facts. Harvard means the program bus and the data bus are separate, which is why the block diagram shows Flash on one path and SRAM on another. PWM pins on the Uno are 3, 5, 6, 9, 10 and 11. People pick Arduino because it is inexpensive, the IDE is cross-platform, the language is small, and the hardware and software are open.",
    "explainZh": "呢堆係要一次過默嘅規格。哈佛架構即係程式同資料記憶體分開，所以方塊圖入面 Flash 同 SRAM 行唔同路。Uno 嘅 PWM 腳係 3、5、6、9、10、11。揀 Arduino 係因為平、IDE 跨平台、語言簡單、硬件軟件開源。"
  },
  {
    "id": "emb-acvm",
    "part": "embedded",
    "source": "2425_1 Q14(a)",
    "stem": "In the automatic chocolate vending machine, what do the coin sorter and the wireless modem do?",
    "options": [
      {
        "id": "a",
        "text": "The coin sorter separates coins by value and interrupts so the payment can be counted. The modem reports sales and can receive a remote price update."
      },
      {
        "id": "b",
        "text": "The coin sorter displays the price, and the modem melts the chocolate."
      },
      {
        "id": "c",
        "text": "Both are actuators that heat water."
      },
      {
        "id": "d",
        "text": "The modem replaces the microcontroller, so no CPU is required."
      }
    ],
    "answer": "a",
    "explainEn": "Coin sorter: denomination into ports, interrupt to tally. Wireless modem: remote sales and updates. The three pieces that matter for changing the price the customer sees are the microcontroller, the wireless modem (or a local keypad), and the LCD.",
    "explainZh": "硬幣分類器按面額分流，並用中斷計數。無線數據機負責遙距報銷量同接收改價。顧客見到嘅價錢要改，關鍵係微控制器、無線數據機（或本地鍵盤）同 LCD。"
  },
  {
    "id": "emb-pwm",
    "part": "embedded",
    "source": "2021_2 Q5(c)(d); 2324_1 Q1(a)",
    "stem": "A potentiometer on A0 should dim an LED. Which combination is right?",
    "options": [
      {
        "id": "a",
        "text": "analogRead on A0 (0 to 1023), map that into 0 to 255, then analogWrite on a PWM pin such as 9"
      },
      {
        "id": "b",
        "text": "digitalRead on A0, then analogWrite with a value up to 1023"
      },
      {
        "id": "c",
        "text": "I²C on pins 0 and 1, because PWM is an I²C feature"
      },
      {
        "id": "d",
        "text": "analogWrite is legal only on A4 and A5"
      }
    ],
    "answer": "a",
    "explainEn": "The ADC count is 0 to 1023. PWM duty on the Uno is 0 to 255, so map bridges them. analogWrite belongs on a PWM pin: 3, 5, 6, 9, 10 or 11. A4 and A5 are the I²C pins SDA and SCL, not the PWM pins.",
    "explainZh": "ADC 讀數係 0 到 1023。PWM 佔空比係 0 到 255，所以中間用 map。analogWrite 要落喺 PWM 腳：3、5、6、9、10 或 11。A4 同 A5 係 I²C 嘅 SDA 同 SCL，唔係 PWM 腳。"
  },
  {
    "id": "ser-spi-proc",
    "part": "serial",
    "source": "2021_1 Q5(a)",
    "stem": "What is the SPI transfer sequence, and which Uno pins are used?",
    "options": [
      {
        "id": "a",
        "text": "Master drives active-low SS low, generates SCK, and shifts MOSI and MISO together, MSB first. SS returns high to end. SCK 13, MOSI 11, MISO 12, SS 10."
      },
      {
        "id": "b",
        "text": "The slave generates SCK, data is LSB first, and SS is active high on pin A4."
      },
      {
        "id": "c",
        "text": "SPI uses one shared data wire and no chip select."
      },
      {
        "id": "d",
        "text": "SPI is the same encoding as USB NRZI."
      }
    ],
    "answer": "a",
    "explainEn": "SPI is full duplex: MOSI and MISO move on the same clocks. The master owns the clock and the select. Select is active low, so the transfer starts by writing 0 to SS and ends by releasing it high.",
    "explainZh": "SPI 係全雙工：MOSI 同 MISO 喺同一組時鐘下一齊移位，MSB 先行。時鐘同片選都由 master 控制。SS 係低電平有效，開始時寫 0，結束時拉返高。"
  },
  {
    "id": "ser-spi-mode",
    "part": "serial",
    "source": "2324_1 Q6(a)",
    "stem": "This timing diagram is the one in 2324/1 Q6(a). Sampling follows the CPOL = 0 clock on the trailing edge. Which mode is that, and what value starts the transfer on active-low SS?",
    "options": [
      {
        "id": "a",
        "text": "SPI_MODE_1, because CPOL = 0 and CPHA = 1. Drive SS to 0 to start."
      },
      {
        "id": "b",
        "text": "SPI_MODE_0, because trailing-edge sampling with a low idle clock is CPHA = 0."
      },
      {
        "id": "c",
        "text": "SPI_MODE_2, and SS must be driven high to start."
      },
      {
        "id": "d",
        "text": "There is no mode number; SPI ignores the clock idle level."
      }
    ],
    "answer": "a",
    "explainEn": "Mode 0 is CPOL 0, CPHA 0, sample on the leading edge. Mode 1 is CPOL 0, CPHA 1, sample on the trailing edge. The paper’s blanks are therefore 1 and 0: SPI_MODE_1, and SS driven low. The diagram also shows MSB before LSB, which is SPI’s usual order.",
    "explainZh": "Mode 0 係 CPOL 0、CPHA 0，前沿取樣。Mode 1 係 CPOL 0、CPHA 1，後沿取樣。所以空格係 1 同 0：SPI_MODE_1，並將 SS 拉低。圖上 MSB 喺 LSB 之前，係 SPI 慣例。",
    "figure": "figures/spi-timing.png",
    "figureAlt": "SPI timing diagram with CPOL 0 and CPOL 1 clocks, MOSI and MISO marked MSB to LSB, SS low during the byte, and sampling ticks."
  },
  {
    "id": "ser-i2c",
    "part": "serial",
    "source": "2021_2 Q5(a)",
    "stem": "Device A is wired as I²C on an Uno. Which pins, and what are their names?",
    "options": [
      {
        "id": "a",
        "text": "A4 is SDA and A5 is SCL, plus shared ground and 5 V"
      },
      {
        "id": "b",
        "text": "Pins 11 and 12, MOSI and MISO"
      },
      {
        "id": "c",
        "text": "Pins 0 and 1 only, because I²C is the same as USB serial"
      },
      {
        "id": "d",
        "text": "Any PWM pin, because I²C is a duty cycle"
      }
    ],
    "answer": "a",
    "explainEn": "I²C on the Uno is A4 (SDA) and A5 (SCL). That is a two-wire addressed bus, not SPI’s four wires. Do not confuse it with the PWM pins or with the hardware UART on pins 0 and 1.",
    "explainZh": "Uno 嘅 I²C 係 A4（SDA）同 A5（SCL）。呢條係兩線、帶地址嘅匯流排，唔係 SPI 嗰四條線，亦唔係 0 同 1 嘅 UART。"
  },
  {
    "id": "ser-nrzi",
    "part": "serial",
    "source": "1920_2 Q4(e)",
    "stem": "USB NRZI is used on the 2019/20 paper. What does a data bit do to the signal?",
    "options": [
      {
        "id": "a",
        "text": "A 0 causes a transition. A 1 causes no transition."
      },
      {
        "id": "b",
        "text": "A 1 causes a transition. A 0 causes no transition."
      },
      {
        "id": "c",
        "text": "Both 0 and 1 force the line high."
      },
      {
        "id": "d",
        "text": "NRZI is a cache replacement rule."
      }
    ],
    "answer": "a",
    "explainEn": "Remember it as the opposite of the guess many people make: in this USB NRZI, 0 flips the level and 1 holds it. The paper starts from a high idle level and then applies that rule to a given bit string. The bit-string arithmetic is a calculation, so it is not drilled here; the rule is the memorize item.",
    "explainZh": "呢條 USB NRZI 同好多人嘅直覺相反：0 會翻轉電平，1 維持不變。試卷由高電平開始，再對一串位元套用呢條規則。逐位計算屬計數，呢度只背規則。"
  },
  {
    "id": "ser-bus-qpi",
    "part": "serial",
    "source": "2223_3 Q3(a) (same paper as 2023_S3)",
    "stem": "On this multicore drawing, legend A is the green arrows, B the grey arrows, and C the black arrows. What is A?",
    "options": [
      {
        "id": "a",
        "text": "QPI, the point-to-point links among the cores and from cores to the I/O hubs"
      },
      {
        "id": "b",
        "text": "The memory bus, because green always means DRAM"
      },
      {
        "id": "c",
        "text": "USB NRZI"
      },
      {
        "id": "d",
        "text": "An SPI chip select"
      }
    ],
    "answer": "a",
    "explainEn": "Follow the colours on the figure, not the swapped labels in the suggested-solution PDF. Green A joins cores to each other and to the I/O hubs: QPI. Grey B joins an I/O hub to I/O devices: PCIe. Black C joins each core to DRAM: the memory bus. The suggested solution swaps those three names; the drawing does not.",
    "explainZh": "跟圖嘅顏色，唔好跟建議答案嗰張對調。綠色 A 連接核心之間同核心去 I/O hub，係 QPI。灰色 B 由 I/O hub 去 I/O 裝置，係 PCIe。黑色 C 由每個核心去 DRAM，係 memory bus。建議答案將三個名對調，圖本身冇。",
    "figure": "figures/multicore-buses.png",
    "figureAlt": "Multicore diagram. Green legend A links cores and I/O hubs. Grey legend B links I/O hubs to I/O devices. Black legend C links cores to DRAM."
  },
  {
    "id": "ser-pcie-tl",
    "part": "serial",
    "source": "2223_3 Q3(b) (same paper as 2023_S3)",
    "stem": "What does the PCIe transaction layer do?",
    "options": [
      {
        "id": "a",
        "text": "It generates and receives the packets used for load/store transfers, and it manages flow control. The link is point-to-point and runs at 100 MHz or faster."
      },
      {
        "id": "b",
        "text": "It is a shared parallel bus identical to classic PCI, with no packets."
      },
      {
        "id": "c",
        "text": "It refreshes DRAM capacitors."
      },
      {
        "id": "d",
        "text": "It is the Arduino delay function."
      }
    ],
    "answer": "a",
    "explainEn": "PCIe replaced shared-bus PCI with point-to-point links. At the transaction layer the two ends build and consume packets and apply flow control. The clock is 100 MHz or higher, which is why those packets can move quickly.",
    "explainZh": "PCIe 用點對點取代舊式共用匯流排 PCI。交易層負責產生同消化封包，並做流量控制。時鐘 100 MHz 或更高，所以封包可以行得快。"
  },
  {
    "id": "ser-bus-c",
    "part": "serial",
    "source": "2223_3 Q3(a) (same paper as 2023_S3)",
    "stem": "On the same bus figure, the black arrows (legend C) run only between a core and a DRAM chip. What bus is C?",
    "options": [
      {
        "id": "a",
        "text": "The memory bus"
      },
      {
        "id": "b",
        "text": "QPI"
      },
      {
        "id": "c",
        "text": "PCIe"
      },
      {
        "id": "d",
        "text": "I²C"
      }
    ],
    "answer": "a",
    "explainEn": "Black links core to DRAM, so C is the memory bus. Grey device links are PCIe. Green core and hub links are QPI. Again, this follows the figure; the suggested-solution sheet names them in a different order.",
    "explainZh": "黑色只連接核心同 DRAM，所以 C 係 memory bus。灰色去裝置係 PCIe。綠色係 QPI。呢個跟圖，建議答案紙嘅次序唔同。",
    "figure": "figures/multicore-buses.png",
    "figureAlt": "The same multicore bus figure, with black arrows between each core and DRAM."
  },
  {
    "id": "pipe-stages",
    "part": "pipeline",
    "source": "1920_1 Q2; 1920_1_LA Q3; 2324_1 Q2(c)",
    "stem": "The six pipeline stages on this flowchart, in order, are:",
    "options": [
      {
        "id": "a",
        "text": "FI, DI, CO, FO, EI, WO"
      },
      {
        "id": "b",
        "text": "WO, EI, FO, CO, DI, FI"
      },
      {
        "id": "c",
        "text": "Fetch, Execute, and then a third stage called USB"
      },
      {
        "id": "d",
        "text": "Boot, BIOS, OS, Login, Halt, Reset"
      }
    ],
    "answer": "a",
    "explainEn": "Fetch instruction, decode instruction, calculate operands, fetch operands, execute, write operand. On this chart an unconditional branch takes the Yes path, updates the PC and empties the pipe, skipping FO, EI and WO.",
    "explainZh": "次序係取指、解碼、計算運算元、取運算元、執行、寫運算元。圖上如果無條件分支係 Yes，就去 Update PC 同 Empty Pipe，跳過 FO、EI、WO。",
    "figure": "figures/pipeline-six-stage.png",
    "figureAlt": "Six-stage pipeline flowchart: FI, DI, CO, an unconditional-branch diamond, FO, EI, WO, then a branch-or-interrupt diamond. The Yes path updates the PC and empties the pipe."
  },
  {
    "id": "pipe-branch-skip",
    "part": "pipeline",
    "source": "1920_1 Q2; 1920_1_LA Q3",
    "stem": "On this six-stage chart, the unconditional-branch diamond answers Yes. Which stages are skipped?",
    "options": [
      {
        "id": "a",
        "text": "Fetch operands, execute, and write operand"
      },
      {
        "id": "b",
        "text": "Fetch instruction and decode only"
      },
      {
        "id": "c",
        "text": "None. Yes and No take the same path."
      },
      {
        "id": "d",
        "text": "The PC update"
      }
    ],
    "answer": "a",
    "explainEn": "The Yes arrow leaves the main column and goes to Update PC, then Empty Pipe. FO, EI and WO are on the No path. That is why an unconditional branch does not fetch operands it will never use.",
    "explainZh": "Yes 箭咀離開主幹，去 Update PC 再 Empty Pipe。FO、EI、WO 喺 No 嗰邊。所以無條件分支唔會去取一啲用唔着嘅運算元。",
    "figure": "figures/pipeline-six-stage.png",
    "figureAlt": "The unconditional-branch diamond on the six-stage pipeline chart, with Yes leading to Update PC."
  },
  {
    "id": "pipe-hazard",
    "part": "pipeline",
    "source": "1920_1 Q2",
    "stem": "ADD R1, R2, R3 is followed by SUB R4, R1, R5. What hazard is that?",
    "options": [
      {
        "id": "a",
        "text": "RAW, a true dependence: the subtract reads R1 before the add has written it"
      },
      {
        "id": "b",
        "text": "WAR: the subtract writes a register the add still needs to read"
      },
      {
        "id": "c",
        "text": "WAW: both instructions write R4"
      },
      {
        "id": "d",
        "text": "No hazard, because pipelines remove all dependences"
      }
    ],
    "answer": "a",
    "explainEn": "A data hazard is an overlap that uses a shared operand out of program order. RAW (read after write) is the true dependence. WAR (write after read) is an anti-dependence. WAW (write after write) is an output dependence. The example in the notes is exactly this ADD then SUB on R1.",
    "explainZh": "資料危害係管道重疊時，共用運算元嘅次序亂咗。RAW（先寫後讀）先係真正嘅數據依賴。WAR 係反依賴，WAW 係輸出依賴。筆記嘅例子就係先 ADD 入 R1，再 SUB 去讀 R1。"
  },
  {
    "id": "pipe-loop",
    "part": "pipeline",
    "source": "1920_1_LA Q4",
    "stem": "How does a loop buffer differ from an instruction cache?",
    "options": [
      {
        "id": "a",
        "text": "A loop buffer is small and holds one contiguous loop body next to the CPU. An instruction cache is larger and can hold many non-contiguous blocks, with tags and replacement."
      },
      {
        "id": "b",
        "text": "They are the same structure with two names."
      },
      {
        "id": "c",
        "text": "A loop buffer stores data operands, and an instruction cache stores only DRAM refresh."
      },
      {
        "id": "d",
        "text": "An instruction cache can hold only a single straight-line loop."
      }
    ],
    "answer": "a",
    "explainEn": "The loop buffer’s benefit is that a tight loop hits locally and stops competing for main memory. It stays simple because it does not need a general tag and replacement scheme. An instruction cache does.",
    "explainZh": "迴圈緩衝區將一段連續嘅迴圈放近 CPU，命中就唔使再爭主記憶體，而且唔使一般嘅標籤同替換邏輯。指令快取更大，可以放多段唔連續嘅區塊，所以要有標籤同替換。"
  },
  {
    "id": "pipe-time",
    "part": "pipeline",
    "source": "2021_2 Q2; 2324_1 Q2(c)",
    "stem": "Ignoring stalls, a pipeline of k stages runs N instructions in how many stage-times, and what does the speedup approach?",
    "options": [
      {
        "id": "a",
        "text": "k + N − 1 stage-times, and the speedup approaches k"
      },
      {
        "id": "b",
        "text": "k × N stage-times, and the speedup approaches 1"
      },
      {
        "id": "c",
        "text": "N − 1 stage-times, and the speedup is zero"
      },
      {
        "id": "d",
        "text": "k + N + 1, and the speedup approaches N"
      }
    ],
    "answer": "a",
    "explainEn": "The pipe fills for k stages, then the remaining N − 1 instructions finish one per stage-time, so the total is k + N − 1. A non-pipelined run takes k × N. The ratio approaches k when N is large. A two-stage pipe is Fetch then Execute, and its ideal speedup approaches 2.",
    "explainZh": "管道要 k 級先填滿，之後每過一級完成一條，總時間係 k + N − 1。無管道要 k × N。N 大嘅時候加速比趨向 k。兩級管道就係 Fetch 然後 Execute，理想加速比趨向 2。"
  },
  {
    "id": "pipe-slot",
    "part": "pipeline",
    "source": "2324_1 Q2(c)",
    "stem": "On this timing diagram, in which time slot are all six stages busy for the first time?",
    "options": [
      {
        "id": "a",
        "text": "Slot 6"
      },
      {
        "id": "b",
        "text": "Slot 1"
      },
      {
        "id": "c",
        "text": "Slot 9"
      },
      {
        "id": "d",
        "text": "Slot 14"
      }
    ],
    "answer": "a",
    "explainEn": "Instruction 1 occupies slots 1 to 6 (FI through WO). Each later instruction starts one slot later. Slot 6 is the first column that contains FI, DI, CO, FO, EI and WO together: instruction 6 is in FI and instruction 1 is in WO. With six equal stages the ideal speedup is 6. The numeric fill time for a specific N is the formula k + N − 1, not a separate base conversion.",
    "explainZh": "指令 1 佔第 1 至第 6 格。之後每條遲一格開始。第 6 格第一次六級都有事做：指令 6 喺 FI，指令 1 喺 WO。六級時間相等，理想加速比係 6。總時間用 k + N − 1，唔使另做進制轉換。",
    "figure": "figures/pipeline-timing.png",
    "figureAlt": "Pipeline timing chart. Nine instructions, slots 1 to 14, stages FI DI CO FO EI WO. Instruction 1 fills slots 1 through 6."
  },
  {
    "id": "pipe-delay",
    "part": "pipeline",
    "source": "2021_2 Q2",
    "stem": "What is a delayed branch?",
    "options": [
      {
        "id": "a",
        "text": "An independent instruction is moved into the slot after the branch, and that slot runs whether or not the branch is taken"
      },
      {
        "id": "b",
        "text": "The branch waits until the cache is flushed to disk"
      },
      {
        "id": "c",
        "text": "Every branch is converted into a NOP and never taken"
      },
      {
        "id": "d",
        "text": "The delay slot must itself be another branch"
      }
    ],
    "answer": "a",
    "explainEn": "The delay slot is filled with an instruction that does not depend on the branch condition. It executes in program order after the branch is issued, taken or not. That hides some of the penalty instead of inserting a bubble.",
    "explainZh": "延遲分支將一條與分支條件無關嘅指令，搬到分支後面嘅延遲槽。無論分支有冇跳，呢個槽都會執行，用嚟填補原本要插入嘅空泡。"
  },
  {
    "id": "old-roles",
    "part": "older",
    "source": "1920_1 Q1",
    "stem": "Processor registers play two roles. What are they?",
    "options": [
      {
        "id": "a",
        "text": "User-visible registers hold operands, addresses and results. Control and status registers (PC, IR, MAR, MBR, PSW) run the processor."
      },
      {
        "id": "b",
        "text": "One role is the hard disk and the other is the keyboard."
      },
      {
        "id": "c",
        "text": "Both roles are only the cache tags."
      },
      {
        "id": "d",
        "text": "User-visible registers include the BIOS, and control registers include the compiler."
      }
    ],
    "answer": "a",
    "explainEn": "User-visible registers cut down traffic to main memory. Control and status registers steer execution: the PC, the IR, the memory address and buffer registers, and the program status word. Condition codes sit with the user-visible state because instructions test them.",
    "explainZh": "使用者可見暫存器放運算元、地址同結果，減少主記憶體流量。控制與狀態暫存器包括 PC、IR、MAR、MBR 同 PSW，用來驅動處理器。條件碼屬於使用者可見嘅狀態，因為指令會測試佢哋。"
  },
  {
    "id": "old-cc",
    "part": "older",
    "source": "1920_1_LA Q2",
    "stem": "What is one advantage and one disadvantage of condition codes?",
    "options": [
      {
        "id": "a",
        "text": "The ALU sets them automatically, so a separate compare can be saved. The disadvantage is extra hardware and flag dependences that get in the way of pipelining."
      },
      {
        "id": "b",
        "text": "They remove all data hazards and make the pipeline longer for free."
      },
      {
        "id": "c",
        "text": "They replace the program counter."
      },
      {
        "id": "d",
        "text": "They are stored only on the hard disk, so they cannot affect a branch."
      }
    ],
    "answer": "a",
    "explainEn": "Condition codes are the flags an ALU operation sets, and later branches test them. The gain is a compact implicit test. The cost is more control state, and a later instruction that depends on the flags is harder to reorder.",
    "explainZh": "條件碼係 ALU 運算自動設低嘅旗標，之後嘅分支會測試佢哋。好處係唔使另寫一次比較。代價係多咗硬件狀態，而且依賴旗標嘅指令較難重排，會阻住流水線。"
  },
  {
    "id": "old-os",
    "part": "older",
    "source": "1920_1_LA Q1",
    "stem": "What is the relationship between the operating system and the hardware?",
    "options": [
      {
        "id": "a",
        "text": "The OS is the resource manager and the abstraction layer. It allocates CPU, memory and I/O through drivers, with user mode and kernel mode."
      },
      {
        "id": "b",
        "text": "The OS is a peripheral chip, and the hardware schedules processes."
      },
      {
        "id": "c",
        "text": "They are unrelated; the OS never touches a device."
      },
      {
        "id": "d",
        "text": "The hardware is a program stored in the same source file as the OS."
      }
    ],
    "answer": "a",
    "explainEn": "The OS sits on top of the hardware and presents processes with CPUs, memory and devices without exposing every wire. Drivers hide device details. Dual-mode operation stops ordinary programs from running privileged instructions.",
    "explainZh": "OS 係資源管理者同抽象層。佢透過驅動分配 CPU、記憶體同 I/O，並用使用者模式同內核模式保護硬件。普通程式唔可以隨便跑特權指令。"
  },
  {
    "id": "old-lang",
    "part": "older",
    "source": "1920_1 Q4; 2122_2 Q5(a); 2021_2 Q4(a)",
    "stem": "Three language levels, and the right one for cycle-level control of one hardware module:",
    "options": [
      {
        "id": "a",
        "text": "Machine language is binary. Assembly is mnemonics, one-to-one with machine code. High-level language is portable and one statement becomes many instructions. Use assembly for direct register and timing control."
      },
      {
        "id": "b",
        "text": "High-level language is one-to-one with machine code and is the usual choice for pin timing."
      },
      {
        "id": "c",
        "text": "Assembly is portable across every CPU without a rewrite."
      },
      {
        "id": "d",
        "text": "Machine language needs a compiler, and assembly needs none of the hardware."
      }
    ],
    "answer": "a",
    "explainEn": "Machine code runs as bits. Assembly needs an assembler and matches the CPU, so it is not portable, but it can name registers and ports and keep tight timing. A high-level language needs a compiler or interpreter, is easier to write, and is the wrong first choice when the job is the exact timing of one module.",
    "explainZh": "機器語言係二進制，CPU 直接執行。組合語言要 assembler，同機器碼一對一，可以直控暫存器同時序，但換 CPU 就要改寫。高階語言一句變多條指令，可移植、易寫，但唔適合要求精確時序嘅單一硬件模組。"
  },
  {
    "id": "old-oop",
    "part": "older",
    "source": "2021_1 Q5(b)",
    "stem": "The SPI library is an object. Which list matches the four advantages named for that?",
    "options": [
      {
        "id": "a",
        "text": "Encapsulation, reuse across sensors, modularity so the driver can change without breaking sketches, and a small high-level interface"
      },
      {
        "id": "b",
        "text": "It removes the need for SCK, MOSI, MISO and SS pins"
      },
      {
        "id": "c",
        "text": "It makes the program slower and prevents any second sketch from calling SPI"
      },
      {
        "id": "d",
        "text": "Objects replace the assembler and the CPU"
      }
    ],
    "answer": "a",
    "explainEn": "Encapsulation hides the SPI registers behind begin and transfer. The same object is reused on another sensor. A fix inside the driver does not rewrite every sketch. The user calls a short method instead of the bus protocol. None of that deletes the physical pins.",
    "explainZh": "封裝將 SPI 暫存器藏喺 begin 同 transfer 後面。同一個物件可以再用喺另一個感測器。改驅動唔使改晒所有 sketch。用家呼叫高層函式，唔使自己逐拍時鐘。呢啲都唔會取消實體腳位。"
  },
  {
    "id": "old-fit",
    "part": "older",
    "source": "1920_2 Q2(c)",
    "stem": "Dynamic partitioning places a new block into a hole. What do first fit, best fit and worst fit choose?",
    "options": [
      {
        "id": "a",
        "text": "First fit takes the first hole that is large enough. Best fit takes the smallest hole that is large enough. Worst fit takes the largest hole."
      },
      {
        "id": "b",
        "text": "First fit takes the largest hole. Best fit takes the first hole. Worst fit takes a hole that is too small."
      },
      {
        "id": "c",
        "text": "All three are cache replacement policies identical to LRU."
      },
      {
        "id": "d",
        "text": "They only apply to ROM."
      }
    ],
    "answer": "a",
    "explainEn": "Scan from the low addresses for first fit and stop at the first success. Best fit hunts the tightest success so that large holes stay available, at the cost of a longer search and tiny leftovers. Worst fit uses the biggest hole, leaving the largest possible remainder. The numeric placement on a particular set of holes is a calculation and is not drilled here.",
    "explainZh": "First fit 由低地址開始，第一個夠大嘅洞就用。Best fit 揀夠大之中最細嗰個，大洞得以保留，但搜尋久，又容易留低碎洞。Worst fit 揀最大嘅洞，剩餘亦最大。具體將邊段放進邊個洞屬計數，呢度只背定義。"
  },
  {
    "id": "old-page",
    "part": "older",
    "source": "2021_1 Q3(b)",
    "stem": "What is paging, at the definition the course needs?",
    "options": [
      {
        "id": "a",
        "text": "Virtual memory is split into fixed-size pages. A page number selects a frame in physical memory, and the offset selects the byte inside that frame."
      },
      {
        "id": "b",
        "text": "Paging is another name for direct-mapped cache tags."
      },
      {
        "id": "c",
        "text": "Pages are variable-sized holes chosen by worst fit only."
      },
      {
        "id": "d",
        "text": "Paging stores the BIOS in the accumulator."
      }
    ],
    "answer": "a",
    "explainEn": "A logical address is a page number plus an offset. The page table turns the page number into a frame number. The offset is copied through. How many bits a particular page size needs is arithmetic, so it is left out; the split itself is the memorize item.",
    "explainZh": "邏輯地址分成頁號加頁內偏移。頁表將頁號換成頁框號，偏移原封不動抄過去。某個頁面大小要幾多 bit 屬計數，呢度只記呢個拆法。"
  },
  {
    "id": "old-shift",
    "part": "older",
    "source": "2021_2 Q1; 1920_2 Q1 concept only",
    "stem": "A logical right shift, an arithmetic right shift, and a rotate differ how?",
    "options": [
      {
        "id": "a",
        "text": "Logical shift fills with 0. Arithmetic right shift fills with the sign bit. Rotate wraps the bit that falls off to the other end."
      },
      {
        "id": "b",
        "text": "All three fill with the sign bit."
      },
      {
        "id": "c",
        "text": "Rotate discards the bit, and a logical shift wraps it."
      },
      {
        "id": "d",
        "text": "They are three cache mapping functions."
      }
    ],
    "answer": "a",
    "explainEn": "Logical shift is for bit patterns and unsigned values: vacated bits become 0. Arithmetic right shift keeps a negative two’s-complement value negative by copying the sign. Rotate is a circular shift. Overflow is the separate idea that two same-sign operands produced a result of the other sign. Computing a particular pattern is not part of this question.",
    "explainZh": "邏輯移位空位補 0，用嚟處理位元同無號數。算術右移複製符號位，負數先會維持負。旋轉係循環，跌出嚟嘅位元由另一端補返。溢位係另一個概念：兩個同號數相加，結果符號卻相反。呢題唔使計某一組位元。"
  },
  {
    "id": "old-states",
    "part": "older",
    "source": "2223_1 Q2(a)",
    "stem": "The detailed instruction-cycle states, in order, start with which three?",
    "options": [
      {
        "id": "a",
        "text": "Instruction address calculation, instruction fetch, instruction operation decoding"
      },
      {
        "id": "b",
        "text": "Operand store, data operation, operand fetch"
      },
      {
        "id": "c",
        "text": "Boot, login, shutdown"
      },
      {
        "id": "d",
        "text": "FI, WO, DI"
      }
    ],
    "answer": "a",
    "explainEn": "The state sequence is iac, if, iod, oac, of, do, os: calculate the instruction address, fetch, decode, calculate the operand address, fetch the operand, operate, store the operand. Multi-operand instructions can loop on the operand states. The four action types during execute are processor-memory, processor-I/O, data processing, and control.",
    "explainZh": "狀態次序係 iac、if、iod、oac、of、do、os：計指令地址、取指、解碼、計運算元地址、取運算元、運算、存運算元。多個運算元可以喺中間循環。執行期間嘅四類動作係處理器—記憶體、處理器—I/O、資料處理、同控制。"
  },
  {
    "id": "old-access",
    "part": "older",
    "source": "NonCalc access methods; gap-check lecture item",
    "stem": "Sequential, direct, random and associative access differ how?",
    "options": [
      {
        "id": "a",
        "text": "Sequential must pass earlier records. Direct jumps to a block, then moves inside it. Random reaches any location in about the same time. Associative searches by content, which is what a cache does with tags."
      },
      {
        "id": "b",
        "text": "Random access can only read the next record. Associative access is a clock pin."
      },
      {
        "id": "c",
        "text": "Direct access means the CPU has no address bus."
      },
      {
        "id": "d",
        "text": "All four are replacement algorithms."
      }
    ],
    "answer": "a",
    "explainEn": "Tape is the sequential picture. A disk is direct: you can seek to a block, then read sequentially inside it. RAM is random. A cache lookup is associative because the tag is compared with the contents, not used as a simple index alone. Fully associative search checks every tag.",
    "explainZh": "磁帶係循序，要經過前面嘅紀錄。磁碟係直接存取：可以跳到某一塊，再喺塊內順序讀。RAM 係隨機，任何位置時間差不多。快取用標籤比對內容，係關聯存取；全關聯就要逐個標籤搜。"
  },
  {
    "id": "old-twos",
    "part": "older",
    "source": "2223_1 Q1(b) concept only; checklist two’s complement range",
    "stem": "Which statement about one’s complement and two’s complement is the concept, not a worked sum?",
    "options": [
      {
        "id": "a",
        "text": "One’s complement has both +0 and −0. Two’s complement has a single zero, and an n-bit signed range runs from −2^(n−1) to 2^(n−1) − 1."
      },
      {
        "id": "b",
        "text": "Both systems have two zeros, and the ranges are identical."
      },
      {
        "id": "c",
        "text": "Two’s complement cannot represent a negative number."
      },
      {
        "id": "d",
        "text": "One’s complement is formed by adding 1 with no invert."
      }
    ],
    "answer": "a",
    "explainEn": "Two’s complement is invert then add 1, which folds the two zeros of one’s complement into one. The extra code becomes the most negative value, so the range is not symmetric: an 8-bit value reaches −128, and the maximum is +127. Actually adding two particular patterns is a calculation and is not in this set.",
    "explainZh": "二補數係取反再加 1，將一補數嘅正零同負零合成一個零。多出嚟嘅編碼變成最負嘅值，所以範圍唔對稱：8 位可以由 −128 到 +127。將兩個具體數相加屬計數，呢套題唔做。"
  },
  {
    "id": "old-ieee",
    "part": "older",
    "source": "2021_1 Q2(f) concept only",
    "stem": "What is IEEE 754 in this course, as a definition rather than a conversion?",
    "options": [
      {
        "id": "a",
        "text": "The standard binary floating-point layout: a sign bit, an exponent field, and a fraction field"
      },
      {
        "id": "b",
        "text": "A cache replacement policy"
      },
      {
        "id": "c",
        "text": "The Arduino function that reads a digital pin"
      },
      {
        "id": "d",
        "text": "A four-wire SPI mode"
      }
    ],
    "answer": "a",
    "explainEn": "The 2020/21 paper asks for a numeric decode of a hex pattern such as 41700000. That arithmetic is intentionally not drilled here. What you should still recognise is the three fields: sign, biased exponent, and fraction.",
    "explainZh": "20/21 嗰題要將一個十六進制位元樣式譯成浮點數，呢種計數呢度故意唔練。要認得嘅係三個欄位：符號、帶偏移嘅指數、同尾數。"
  }
];
