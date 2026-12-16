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
        "text": "Still at the instruction that was just copied into the IR, as if PC had not moved yet"
      },
      {
        "id": "b",
        "text": "At the next instruction, because PC was incremented during fetch"
      },
      {
        "id": "c",
        "text": "At the accumulator, which now holds the opcode instead of an ALU result value"
      },
      {
        "id": "d",
        "text": "At the reset vector in the BIOS ROM, as if every fetch restarted the whole machine"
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
        "text": "Address register (MAR)"
      },
      {
        "id": "c",
        "text": "Program counter, which still holds the opcode bits"
      },
      {
        "id": "d",
        "text": "Stack pointer (SP)"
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
        "text": "The ALU result of the instruction"
      },
      {
        "id": "b",
        "text": "The address of the next instruction"
      },
      {
        "id": "c",
        "text": "A copy of the BIOS firmware"
      },
      {
        "id": "d",
        "text": "The offset inside a cache line"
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
    "stem": "During decode, the instruction is already in the IR. Which statement about the PC and the accumulator in that stage is right?",
    "options": [
      {
        "id": "a",
        "text": "The PC is updated on every decode, and the AC is cleared before the opcode is read"
      },
      {
        "id": "b",
        "text": "The control unit decodes the IR; the PC stays put; the AC is not used"
      },
      {
        "id": "c",
        "text": "Decode always stores the ALU result back to main memory before Execute begins"
      },
      {
        "id": "d",
        "text": "Decode is skipped whenever the cache hits, so the IR is never examined on a hit"
      }
    ],
    "answer": "b",
    "explainEn": "Decode examines the instruction that fetch already placed in the IR. It does not increment the PC: that increment happened during fetch, so the PC already addresses the next instruction. The accumulator is not part of decode; it is where an arithmetic execute writes the ALU result. A branch is the case that changes the PC later, during execute, not during an ordinary decode.",
    "explainZh": "Decode 解讀嘅係 Fetch 已經放入 IR 嘅指令。呢一步唔會再加 PC：PC 喺 Fetch 已經加咗 1，所以而家指住下一條。累加器唔參與解碼；算術指令係喺 Execute 先將 ALU 結果寫入 AC。普通解碼唔改 PC，只有分支先會喺執行時改 PC。"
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
        "text": "MAR holds the data word; MBR holds only the opcode name from the assembler listing"
      },
      {
        "id": "c",
        "text": "Both MAR and MBR hold identical copies of the program counter on every cycle"
      },
      {
        "id": "d",
        "text": "MAR stores the BIOS image; MBR stores the operating-system kernel permanently"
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
        "text": "Step 1, when the processor merely decides to fetch and has not yet placed an address on the bus"
      },
      {
        "id": "b",
        "text": "Step 3: the control unit asserts Read, the word returns on the data bus into the MBR, and PC ← PC + 1"
      },
      {
        "id": "c",
        "text": "Step 5, after the instruction has already been executed and a result may already be stored"
      },
      {
        "id": "d",
        "text": "There is no PC update until the instruction finishes executing, so PC stays on the current instruction"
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
        "text": "Data word first on the address bus, then an address on the data bus, with the control bus left unused"
      },
      {
        "id": "c",
        "text": "The control bus carries the memory address while the address bus returns the data word to the CPU"
      },
      {
        "id": "d",
        "text": "The CPU writes the data word onto the bus before it has sent any address or Read command"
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
        "text": "An enabled interrupt replaces Fetch on every instruction, so Mem[PC] to IR never happens in normal code"
      },
      {
        "id": "c",
        "text": "A pending interrupt is serviced only after power-off, once the BIOS ROM image has been erased"
      },
      {
        "id": "d",
        "text": "A pending interrupt waits until the next cold boot, and it is handled only by the BIOS checks"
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
        "text": "CPU, main memory, I/O module, and the system bus"
      },
      {
        "id": "b",
        "text": "Compiler, linker, loader, and the debugger"
      },
      {
        "id": "c",
        "text": "Fetch, Decode, Execute, and Store stages"
      },
      {
        "id": "d",
        "text": "SRAM, DRAM, EEPROM, and Flash cells"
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
    "stem": "Which set of blocks sits inside the processor itself, rather than being reached through an I/O module?",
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
    "explainEn": "Inside the processor are the control unit, the ALU, the registers, and the clock that paces them. The control unit directs operations. The ALU does the arithmetic and logic. Registers hold the instruction, addresses and intermediate values. The disk, keyboard and other peripherals are outside and are reached through an I/O module.",
    "explainZh": "處理器入面係控制單元、ALU、暫存器，同埋負責節拍嘅時鐘。控制單元指揮操作，ALU 做算術同邏輯，暫存器放住指令、位址同中間結果。磁碟、鍵盤呢類周邊喺外面，要經 I/O 模組先接觸到。"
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
        "text": "Printing, routing, compiling, and linking files"
      },
      {
        "id": "c",
        "text": "Fetching, decoding, executing, and storing results"
      },
      {
        "id": "d",
        "text": "Refreshing, erasing, booting, and polling devices"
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
        "text": "A core is always a separate motherboard, and one CPU package is never allowed to hold more than one core, so a multicore package would be disallowed by definition"
      },
      {
        "id": "c",
        "text": "CPU, core and processor are three chips that never share a cache, a bus or a memory controller, so the three words would not describe nested hardware"
      },
      {
        "id": "d",
        "text": "The processor is only the cooling fan, and the core is only the power brick plugged in beside the board, so the chip and the fan would be swapped"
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
    "stem": "On a one-word read, what does the address bus carry, what does the data bus carry, and what does the control bus carry?",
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
    "explainEn": "The address bus carries the location being read: where. The control bus carries the Read command and the timing: when and which operation. The data bus carries the word that comes back: what. The CPU then latches that word into a register such as the IR or the AC. The same three roles apply to a one-word read from an I/O module. The control bus does not carry the address, and the data does not travel before the address is sent.",
    "explainZh": "位址匯流排載住要讀嘅位置，即係邊度。控制匯流排載住 Read 同埋時序，即係幾時、做讀定寫。資料匯流排載住送返嚟嘅字，即係咩內容。CPU 再將個字鎖入暫存器，例如 IR 或 AC。由 I/O 模組讀一個字都係呢三個角色。控制匯流排唔載位址，亦唔可以未送位址就先送資料。"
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
        "text": "The compiler executes the binary directly from disk, using neither the CPU nor a copy in main memory"
      },
      {
        "id": "c",
        "text": "The BIOS runs every user application from ROM and never copies that program into RAM first"
      },
      {
        "id": "d",
        "text": "The program executes inside the keyboard controller and never uses main memory or the CPU"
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
        "text": "The CPU block"
      },
      {
        "id": "b",
        "text": "Main memory"
      },
      {
        "id": "c",
        "text": "One register"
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
        "text": "The control unit (sequencing / control block inside the CPU on the hierarchy figure)"
      },
      {
        "id": "b",
        "text": "The ALU (datapath arithmetic block, not the sequencing/control block marked here)"
      },
      {
        "id": "c",
        "text": "Main memory (outside the CPU circle in the outer computer structure)"
      },
      {
        "id": "d",
        "text": "An I/O device (also outside the CPU, not the on-chip control block)"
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
        "text": "The shared L3 cache"
      },
      {
        "id": "b",
        "text": "The keyboard chip"
      },
      {
        "id": "c",
        "text": "The BIOS ROM"
      },
      {
        "id": "d",
        "text": "One data register"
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
    "stem": "On the single-processor hierarchy, number 2 sits beside the CPU and outside the CPU circle. What is number 2?",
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
    "explainEn": "The outer computer is split into I/O, main memory, the system bus, and the CPU. On this figure those are numbers 1, 2, 3 and 4, so number 2 is main memory. Number 4 is the CPU. Inside it, number 6 is the ALU. Number 2 is not an I/O device and it is not the control unit.",
    "explainZh": "部電腦外圍分成 I/O、主記憶體、系統匯流排同 CPU。呢張圖係 1、2、3、4，所以 2 係主記憶體。4 係 CPU。入面 6 先係 ALU。2 唔係 I/O 裝置，亦唔係控制單元。",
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
        "text": "The CPU block"
      },
      {
        "id": "b",
        "text": "The I/O module"
      },
      {
        "id": "c",
        "text": "The system bus"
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
        "text": "In a user document on the desktop that disappears when the editor window closes"
      },
      {
        "id": "c",
        "text": "Only in the cloud, downloaded after the user has already finished logging into the GUI"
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
    "stem": "BIOS blank A: the CPU starts and fetches (A) into RAM from the BIOS. What is A?",
    "options": [
      {
        "id": "a",
        "text": "BIOS instructions"
      },
      {
        "id": "b",
        "text": "User photographs"
      },
      {
        "id": "c",
        "text": "A Java program"
      },
      {
        "id": "d",
        "text": "The print queue"
      }
    ],
    "answer": "a",
    "explainEn": "Blank A is instructions. At power-on the CPU fetches BIOS instructions from ROM into RAM. It is not yet fetching the operating system, and it is not fetching a scan code or a cache block. The OS is loaded later, from the disk, after the hardware check.",
    "explainZh": "空格 A 係 instructions（指令）。一通電，CPU 由 ROM 入面嘅 BIOS 攞指令入 RAM。呢陣仲未係攞作業系統，亦唔係攞掃描碼或快取塊。OS 要遲啲、硬件檢查之後，先由磁碟載入。"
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
    "stem": "From power-on until the operating system is running, which BIOS startup order is right?",
    "options": [
      {
        "id": "a",
        "text": "CPU runs BIOS from ROM, BIOS checks hardware, BIOS loads the OS from the disk into RAM, BIOS transfers control to the OS"
      },
      {
        "id": "b",
        "text": "The OS starts in empty RAM and then compiles a BIOS in software before any hardware check runs"
      },
      {
        "id": "c",
        "text": "The user application is read from disk before firmware starts and before the machine is checked"
      },
      {
        "id": "d",
        "text": "RAM keeps the whole OS with the power off, so BIOS firmware is not needed when the machine starts"
      }
    ],
    "answer": "a",
    "explainEn": "Power-on does not start in the OS, because RAM is empty. The order to recite is: the CPU fetches BIOS instructions into RAM; the BIOS starts the monitor and keyboard and checks that the computer is working (looking for RAM is only the example); the BIOS looks for the operating system; the BIOS loads that OS from the disk into RAM; the BIOS transfers control to the OS. After that the BIOS does very little. The BIOS does not compile or create the OS.",
    "explainZh": "一通電唔會由 OS 開始，因為 RAM 係空。要背嘅次序：CPU 由 BIOS 攞指令入 RAM；BIOS 開顯示器同鍵盤，並檢查部電腦是否正常（搵 RAM 只係例子）；BIOS 搵作業系統；BIOS 由磁碟將 OS 載入 RAM；BIOS 將控制權交俾 OS。之後 BIOS 幾乎唔再做事。BIOS 唔會編譯或者造一個新 OS。"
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
        "text": "It is faster than CPU registers and is where the ALU permanently writes every intermediate result it computes"
      },
      {
        "id": "c",
        "text": "It replaces the address bus entirely, so the motherboard no longer needs any address lines at all"
      },
      {
        "id": "d",
        "text": "It is volatile like RAM, so it is cleared on every fetch and cannot keep files after power is removed"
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
        "text": "A hardware divider circuit soldered permanently into the ALU arithmetic datapath"
      },
      {
        "id": "c",
        "text": "The ROM chip that stores only the BIOS image and never translates user assembly source"
      },
      {
        "id": "d",
        "text": "A cache replacement policy such as LRU, used when a cache line must be evicted"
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
        "text": "Two-pass, because writing and rereading an intermediate file always makes assembly faster overall"
      },
      {
        "id": "c",
        "text": "Neither; assemblers never scan source lines and only copy the BIOS image into Flash memory"
      },
      {
        "id": "d",
        "text": "A three-pass tool that runs a full link-edit after every source line, which is always the quickest"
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
        "text": "One-pass only, because a single left-to-right scan already knows every label that appears later"
      },
      {
        "id": "c",
        "text": "No assembler in this course’s model can ever resolve a forward reference under any circumstance"
      },
      {
        "id": "d",
        "text": "Only the loader resolves labels; the assembler deliberately leaves every address field blank"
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
        "text": "The two-pass assembler"
      },
      {
        "id": "b",
        "text": "The one-pass assembler"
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
        "text": "SUB A, B, result left in A"
      },
      {
        "id": "d",
        "text": "ADD Y, A, B instead"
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
        "text": "LOAD and ADD are zero-address; the stack ADD is one-address"
      },
      {
        "id": "c",
        "text": "Both forms are three-address, with every operand written out"
      },
      {
        "id": "d",
        "text": "Both forms are two-address, and the stack is not used"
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
        "text": "40 bits, one bit for each instruction in the set"
      },
      {
        "id": "c",
        "text": "5 bits, by rounding log2(40) down instead of up"
      },
      {
        "id": "d",
        "text": "4 bits, the same width as a single hex digit"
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
        "text": "Pass 1 writes the final object file immediately; pass 2 then deletes the symbol table before any address resolution can occur."
      },
      {
        "id": "c",
        "text": "Both assembler passes only refresh DRAM rows on the DIMMs and never examine assembly mnemonics, labels or directives."
      },
      {
        "id": "d",
        "text": "Pass 2 is required to run before pass 1 and invents numeric addresses without ever reading the assembly source file."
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
        "text": "A[1] lives only in a CPU register, so the cache and main memory are never involved at all."
      },
      {
        "id": "c",
        "text": "The second access is forced to miss whenever the first access missed, regardless of block size."
      },
      {
        "id": "d",
        "text": "LRU immediately deletes A[1] from the newly filled block as soon as A[0] arrives in the cache."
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
    "stem": "SRAM and DRAM are both volatile RAM. Which pairing of storage cell, refresh, and typical use is right?",
    "options": [
      {
        "id": "a",
        "text": "SRAM uses flip-flops, needs no refresh, and is used for cache. DRAM uses capacitors, needs refresh, and is main memory."
      },
      {
        "id": "b",
        "text": "DRAM is the fast on-chip cache, while SRAM is the main memory that must be refreshed every few milliseconds."
      },
      {
        "id": "c",
        "text": "Both SRAM and DRAM keep their stored bits after power is removed, just like non-volatile ROM devices."
      },
      {
        "id": "d",
        "text": "SRAM cells are programmed and erased with ultraviolet light through a quartz window on the package."
      }
    ],
    "answer": "a",
    "explainEn": "SRAM stores each bit in a flip-flop. It does not need a refresh, it is fast, and it costs more per bit, so it is used for cache. DRAM stores charge on a capacitor. The charge leaks, so the cells must be refreshed, and the density is why DRAM is main memory. Both lose their contents when power is removed. Swapping the cell type, or calling either of them non-volatile like ROM, is the usual trap.",
    "explainZh": "SRAM 用翻轉器存每一位，唔使 refresh，快但貴，所以用嚟做快取。DRAM 用電容存電荷，電荷會漏，所以要週期 refresh，密度高所以做主記憶體。兩種斷電都會冇。將電容同翻轉器對調，或者當佢哋同 ROM 一樣非揮發，就係常見陷阱。"
  },
  {
    "id": "mem-volatile",
    "part": "memory",
    "source": "2526_1 C2(c); 2425_1 Q14(c)",
    "stem": "Of the ATmega328P memories Flash, SRAM and EEPROM, which one is volatile?",
    "options": [
      {
        "id": "a",
        "text": "SRAM only"
      },
      {
        "id": "b",
        "text": "Flash only"
      },
      {
        "id": "c",
        "text": "EEPROM only"
      },
      {
        "id": "d",
        "text": "None of them"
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
    "stem": "ROM, PROM, EPROM, EEPROM and Flash are not erased the same way. Which erasure method matches each one?",
    "options": [
      {
        "id": "a",
        "text": "ROM cannot be erased. PROM is one-time programmable. EPROM is erased by ultraviolet light, whole chip. EEPROM is erased electrically, by byte. Flash is erased electrically, by block or sector."
      },
      {
        "id": "b",
        "text": "EPROM is erased one byte at a time by a normal CPU store cycle with no UV window, and Flash memory cannot be erased by ultraviolet light, electricity, or any other method once programmed."
      },
      {
        "id": "c",
        "text": "PROM can be erased with ultraviolet light through a quartz window as often as needed in the field and then rewritten like EEPROM, so it is never a one-time device."
      },
      {
        "id": "d",
        "text": "Flash is a volatile technology that loses every bit when power is removed, while mask ROM chips are wired directly as the CPU’s general-purpose register file."
      }
    ],
    "answer": "a",
    "explainEn": "Mask ROM is factory-written and cannot be erased. PROM is programmed once electrically and is not erased in the field. EPROM is erased by ultraviolet light, and the erase is the whole chip. EEPROM is erased electrically, typically one byte at a time, which suits a few saved settings. Flash is erased electrically by block or sector and is the usual non-volatile program store. Mixing UV with byte erase, or calling Flash volatile, is the trap.",
    "explainZh": "Mask ROM 出廠寫死，唔可以擦。PROM 電寫一次，出貨後唔擦。EPROM 用紫外光擦，而且係成粒晶片一齊擦。EEPROM 用電擦，通常一次一個 byte，適合存少量設定。Flash 用電按區塊或扇區擦，係常見嘅非揮發程式儲存。將紫外光同逐 byte 擦除撈亂，或者話 Flash 會揮發，就係陷阱。"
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
        "text": "Write-through never updates the cache line at all, while write-back never writes a dirty line back to main memory"
      },
      {
        "id": "c",
        "text": "Write-through and write-back are only two names for the LRU replacement policy, not two different ways to handle a store"
      },
      {
        "id": "d",
        "text": "Write-back is legal only when the target memory is ROM, even though ROM cannot accept the value being stored"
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
        "text": "Access time is redefined as the purchase price per stored bit; cycle time means the calendar year stamped on the clock crystal; transfer rate means only how many package pins the chip has."
      },
      {
        "id": "c",
        "text": "Access time, memory cycle time and transfer rate are treated as three interchangeable names for the cache hit-rate percentage and for nothing else."
      },
      {
        "id": "d",
        "text": "Cycle time is always shorter than access time in every datasheet, because the recovery portion of a memory cycle is treated as completely free."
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
        "text": "Registers are slower than main memory but cost nothing, so every program should keep all of its data in registers alone."
      },
      {
        "id": "c",
        "text": "Main memory is faster than a register file precisely because main memory has a much larger capacity."
      },
      {
        "id": "d",
        "text": "There is no speed/capacity/cost trade-off; every level of the hierarchy has identical speed and identical cost per bit."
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
        "text": "A hit means the presented address was illegal, while a miss means the ALU reported an arithmetic overflow flag."
      },
      {
        "id": "c",
        "text": "A hit means the cache writes a sector to disk, while a miss means the BIOS firmware image is cleared from ROM."
      },
      {
        "id": "d",
        "text": "Hit rate is always exactly 1, because the cache is only consulted after main memory has already returned the word."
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
        "text": "On-chip SRAM alone, because the application program must survive indefinitely after every power-off event"
      },
      {
        "id": "c",
        "text": "EEPROM that must be erased with ultraviolet light through a quartz window before every single board boot"
      },
      {
        "id": "d",
        "text": "A mechanical hard-disk drive built into the microcontroller package instead of any on-chip non-volatile memory"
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
        "text": "Any memory block can occupy any slot, so every access compares tags across the whole fully associative cache the arrangement drawn for a fully associative cache"
      },
      {
        "id": "c",
        "text": "The direct-mapped cache stores no tags at all, which makes hits impossible no matter which address is presented so the one comparison in that picture could not succeed"
      },
      {
        "id": "d",
        "text": "Direct mapping always uses LRU among four ways inside the selected set, just like a 4-way set-associative design instead of one fixed slot per block"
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
        "text": "On a miss, once the cache or the set is full and some block has to be evicted"
      },
      {
        "id": "b",
        "text": "On every hit, so that the matching word can be copied out to disk before the program continues"
      },
      {
        "id": "c",
        "text": "Only once, at the moment the machine is first powered on, and never again during normal execution"
      },
      {
        "id": "d",
        "text": "Never for a fully associative cache, because a fully associative design is forbidden from evicting any line"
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
    "stem": "A gaming console reuses recent textures, a database keeps hitting the same records, and a tiny controller needs cheap logic for an unpredictable pattern. Which replacement policy fits each?",
    "options": [
      {
        "id": "a",
        "text": "Gaming console with strong temporal locality: LRU. Database of repeatedly queried records: LFU. A tiny controller where the logic must be cheap and the pattern is unpredictable: FIFO."
      },
      {
        "id": "b",
        "text": "Gaming console workloads should use FIFO only; hot database records should use pure random eviction; a minimal microcontroller should implement full LFU with complex per-line frequency counters."
      },
      {
        "id": "c",
        "text": "All three workloads should ignore replacement policies entirely and pretend that choosing write-through versus write-back also selects which cache line to evict."
      },
      {
        "id": "d",
        "text": "LRU is incorrectly defined as evicting the most recently used block on every miss, which is the opposite of least-recently-used behaviour taught in the course."
      }
    ],
    "answer": "a",
    "explainEn": "Replacement is only needed when the cache or set is full and a miss needs a victim. LRU removes the block that has not been used for the longest time, which matches strong temporal locality such as game textures and loop variables, so the gaming console is LRU. LFU removes the block used the fewest times, which matches stable hot records such as a database that queries the same rows repeatedly, so the database server is LFU. FIFO removes the oldest arrival regardless of later hits. It is the cheap policy when the pattern is not very predictable and the hardware must stay simple.",
    "explainZh": "快取或嗰組已滿，未命中要踢走一塊，先需要替換。LRU 踢最耐冇用過嘅塊，適合時間局部性強嘅工作，例如遊戲材質同迴圈變數，所以遊戲機用 LRU。LFU 踢用得最少次嘅塊，適合長期都係同一批熱門資料，例如資料庫重複查同一啲紀錄，所以資料庫伺服器用 LFU。FIFO 不管之後有冇再用，踢最早入嚟嘅塊。模式難預測、又要線路平，就用 FIFO。"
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
        "text": "Sequential, direct, and random access. Read, Write, and Test."
      },
      {
        "id": "c",
        "text": "PROM, EPROM, and EEPROM. Boot, login, and halt."
      },
      {
        "id": "d",
        "text": "Direct mapping only. First fit, best fit, and worst fit."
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
    "stem": "Programmed I/O, interrupt-driven I/O and DMA differ by who waits, who moves each word, and whether an interrupt is used. Which row is right?",
    "options": [
      {
        "id": "a",
        "text": "Programmed I/O: CPU polls, no interrupt, CPU moves each word. Interrupt-driven: CPU does other work until an interrupt, but the CPU still moves each word. DMA: the controller moves the block, and the CPU is interrupted when it finishes."
      },
      {
        "id": "b",
        "text": "Programmed I/O is renamed DMA block movement; interrupt-driven I/O never notifies the CPU that a device needs service; DMA means the CPU itself polls a status register in a tight loop for every word"
      },
      {
        "id": "c",
        "text": "In programmed, interrupt-driven and DMA techniques alike, the CPU’s interrupt-service routine itself still moves every data word of a large block from the device into memory"
      },
      {
        "id": "d",
        "text": "DMA is described as ordinary software polling under a different lecture title, still requiring the CPU to copy each word one by one with load and store instructions"
      }
    ],
    "answer": "a",
    "explainEn": "Programmed I/O does not use an interrupt. The CPU polls status and moves every word, so it is busy the whole time. Interrupt-driven I/O lets the CPU do other work until the device interrupts, but the CPU still moves each word in the service routine. DMA uses a controller to move the block between the device and memory; the CPU is interrupted when the block finishes, not once per word. Calling DMA a poll loop, or saying every technique moves the block inside the ISR, swaps those three rows.",
    "explainZh": "程式控制 I/O 唔用中斷。CPU 輪詢狀態，每個字都自己搬，全程忙等。中斷驅動 I/O 等裝置中斷先返嚟，中間可以做其他嘢，但每個字仍然係 CPU 喺服務程序入面搬。DMA 由控制器喺裝置同記憶體之間搬成塊，CPU 只係成塊搬完先收到中斷，唔係每個字一次。將 DMA 講成輪詢，或者話三種都係 ISR 搬成塊，就係將三行對調。"
  },
  {
    "id": "io-matrix",
    "part": "io",
    "source": "2526_1 C3(a); 2526_2 C3(a) Table 9",
    "stem": "A table classifies I/O by whether the bytes go through the processor and whether interrupts are used. Which matching is right?",
    "options": [
      {
        "id": "a",
        "text": "Through the processor and no interrupts: programmed I/O. Through the processor with interrupts: interrupt-driven I/O. Directly between I/O and memory, with an interrupt: DMA."
      },
      {
        "id": "b",
        "text": "Through the processor with no interrupts is labelled DMA; a direct path between I/O and memory is labelled programmed I/O; any use of interrupts is said to mean something outside this taxonomy."
      },
      {
        "id": "c",
        "text": "Any data path that raises even one interrupt is automatically classified as programmed I/O, regardless of whether the CPU or a DMA controller moves the words."
      },
      {
        "id": "d",
        "text": "A path that goes directly to memory with no CPU involvement even for channel setup is called programmed I/O rather than DMA in this swapped wording."
      }
    ],
    "answer": "a",
    "explainEn": "Through the processor and no interrupts is programmed I/O (polling or busy-wait), and the CPU is fully occupied. Through the processor with interrupts is interrupt-driven I/O, and CPU involvement during the wait is small. Directly between the device and memory, with an interrupt when the block completes, is DMA, and the CPU moves none of the words during the transfer. Swapping DMA onto the “no interrupt, through the processor” cell is the trap.",
    "explainZh": "經處理器、又冇中斷，係程式控制 I/O（輪詢或忙等），CPU 全程佔住。經處理器、用中斷，係中斷驅動 I/O，等緊嗰陣 CPU 參與少。裝置同記憶體直接傳，成塊完成先中斷，係 DMA，傳送期間 CPU 唔使搬每個字。將 DMA 放去「經處理器、冇中斷」嗰格就係陷阱。"
  },
  {
    "id": "io-apps",
    "part": "io",
    "source": "2425_2 Q14(a); 2526_1 C3(b)",
    "stem": "Match each job to the I/O technique: a sensor polled every 1 ms, a single key press while the CPU has other work, a large disk-to-memory copy, and high-rate network packets.",
    "options": [
      {
        "id": "a",
        "text": "A sensor polled every 1 ms: programmed I/O. One key press: interrupt-driven. A large disk-to-memory copy: DMA. High-rate network packets: DCA."
      },
      {
        "id": "b",
        "text": "The keyboard should use DMA for every single keypress, while a large disk transfer should busy-wait in programmed I/O for both the keyboard and the disk"
      },
      {
        "id": "c",
        "text": "Use DCA for one slow push-button, and keep programmed I/O for the multi-gigabit network cards on those two jobs"
      },
      {
        "id": "d",
        "text": "Use programmed I/O for every disk-block move, and do not use interrupts or DMA for storage, which gives the disk-block job to polling and drops DMA on every storage transfer"
      }
    ],
    "answer": "a",
    "explainEn": "A sensor that is polled every 1 ms in a status loop is programmed I/O: the CPU busy-waits and moves the data. One key press, while the CPU should keep doing other work, is interrupt-driven I/O. A large copy from disk into memory is DMA: the controller moves the block and the CPU is involved at the end, not for every word. High-rate network packets are the DCA case: the NIC places packet data in the CPU’s last-level cache so the CPU does not miss back to DRAM the way ordinary DMA would.",
    "explainZh": "每 1 ms 喺狀態迴圈入面輪詢感測器，係程式控制 I/O：CPU 忙等兼自己搬資料。撳一個鍵，同時 CPU 仲要做其他嘢，係中斷驅動 I/O。由磁碟抄一大塊入記憶體，係 DMA：控制器搬成塊，CPU 唔使逐個字搬。極高速網路封包係 DCA：網卡將封包直接放入 CPU 最後層快取，避免普通 DMA 寫入 DRAM 之後再快取未命中。"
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
        "text": "DCA turns the network interface completely off so the CPU has less work and never sees packet data."
      },
      {
        "id": "c",
        "text": "DCA makes the CPU copy every byte of every packet in a tight polling loops instead of using the cache."
      },
      {
        "id": "d",
        "text": "DCA replaces the program counter with the disk controller address during every ordinary instruction fetch."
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
        "text": "The I/O module forces the CPU to bit-bang every device wire directly, providing no buffering, no timing assistance and no error checking of its own."
      },
      {
        "id": "c",
        "text": "The I/O module removes any need for address, data and control information on the system bus whenever a peripheral transfer is in progress."
      },
      {
        "id": "d",
        "text": "The I/O module executes the user application program instead of the CPU, so the processor core can be powered down for the whole transfer."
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
        "text": "Memory-mapped I/O, because a normal load hits a device address"
      },
      {
        "id": "b",
        "text": "Isolated I/O, because a normal load is the special I/O instruction"
      },
      {
        "id": "c",
        "text": "DMA, because any device address means a block transfer"
      },
      {
        "id": "d",
        "text": "NRZI, because the address names a USB line code"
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
        "text": "The only drawbacks named are having too much cache and too little ROM, and the recommended fix is to disable interrupts forever on the processor."
      },
      {
        "id": "c",
        "text": "CPU-managed programmed or interrupt I/O is claimed to be faster than DMA for huge blocks, so the course says the design never needs to change."
      },
      {
        "id": "d",
        "text": "The lectures list the colour used on the bus diagram as the only drawback of CPU-managed I/O, with no mention of transfer-rate or instruction overhead."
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
        "text": "Software polling of status registers is claimed to be always faster than dedicated interrupt request lines, while somehow still consuming one exclusive CPU pin for every attached device and the shared line would still be the faster design"
      },
      {
        "id": "c",
        "text": "Multiple dedicated interrupt request lines are described as a pure software loop that uses no extra package pins and that never identifies which device requested service and the pin count would not grow with the number of devices"
      },
      {
        "id": "d",
        "text": "Both the multi-line and the software-poll identification methods are said to require a fully completed DMA block transfer before the CPU is allowed to learn which device interrupted and the CPU would stay unaware until that DMA block ended"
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
        "text": "Clear the entire disk contents first, then reboot the machine before any interrupt service routine may run."
      },
      {
        "id": "c",
        "text": "Increment the program counter as usual and ignore the interrupt request line for the rest of the program."
      },
      {
        "id": "d",
        "text": "Write the interrupt service routine bytes into the keyboard scan-code register instead of using a vector."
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
        "text": "Write the received data word straight into memory without ever letting the CPU run other work"
      },
      {
        "id": "c",
        "text": "DMA copies the whole file automatically with no CPU setup, acknowledgement or interrupt involvement"
      },
      {
        "id": "d",
        "text": "The device reports an error immediately and the transfer path on the flowchart is abandoned forever"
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
        "text": "The CPU busy-waiting in a poll loop that never accepts or services a device interrupt request"
      },
      {
        "id": "c",
        "text": "The final store of the word into memory after the interrupt-driven transfer has already completed"
      },
      {
        "id": "d",
        "text": "A reset of the BIOS firmware that discards the pending interrupt before any ISR can run"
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
    "stem": "A key is pressed and the letter later appears on the display. Which keyboard-to-display order is right?",
    "options": [
      {
        "id": "a",
        "text": "Keypress, scan code, I/O module, OS interrupt, Unicode, glyph, GPU, screen"
      },
      {
        "id": "b",
        "text": "Keypress, Unicode letter, GPU bitmap, with no OS and no scan code"
      },
      {
        "id": "c",
        "text": "GPU scan code, keyboard glyph, then the OS interrupt, then the screen"
      },
      {
        "id": "d",
        "text": "Unicode inside the key, then the scan code, then the GPU, then the OS"
      }
    ],
    "answer": "a",
    "explainEn": "The keyboard does not send the finished letter “A”. The path is: the keypress makes an electrical signal; the keyboard chip emits a scan code; that code is sent to an I/O module over USB or Bluetooth; the OS learns about it, usually by an interrupt; the OS creates an event for the active application; the OS turns the scan code into Unicode and passes it to the app; the app builds a glyph; the CPU hands that image to the GPU and it appears on the screen. Skipping the OS, or generating Unicode inside the key switch, misses the path the notes ask you to recite.",
    "explainZh": "鍵盤唔會直接送出字母「A」。路徑係：撳掣產生電訊號；鍵盤晶片出掃描碼；掃描碼經 USB 或藍牙去 I/O 模組；OS 通常靠中斷知道有掣；OS 為當前程式建立事件；OS 將掃描碼轉成 Unicode 交俾程式；程式造出字形；CPU 將影像交俾 GPU 顯示上螢幕。跳過 OS，或者話 Unicode 喺掣入面已經產生，都唔係要背嗰條路徑。"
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
        "text": "Any desktop application that happens to run under a general-purpose operating system on a PC"
      },
      {
        "id": "c",
        "text": "A passive tank, pipe or mechanical linkage that contains no processor, software or sensing at all"
      },
      {
        "id": "d",
        "text": "A general-purpose computer sold to run whatever arbitrary software the end user later installs"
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
        "text": "Only the water tank and a PC operating system"
      },
      {
        "id": "d",
        "text": "A compiler, a browser, and a laptop text editor"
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
    "stem": "A battery-powered embedded design has to meet energy, real-time and size limits. Which three challenges match the notes?",
    "options": [
      {
        "id": "a",
        "text": "Battery life because power scales with C V² f; wake-up latency versus real-time deadlines; and tight size, memory and cost"
      },
      {
        "id": "b",
        "text": "Adding a discrete GPU, raising the supply rail to 48 V, and storing the entire program only on a spinning hard disk"
      },
      {
        "id": "c",
        "text": "A faster desktop operating system, a larger monitor, and a full-size mechanical keyboard on the bench"
      },
      {
        "id": "d",
        "text": "Only the colour of the plastic case, with no limit from energy, deadlines, board size or cost"
      }
    ],
    "answer": "a",
    "explainEn": "The three challenges are power and battery life, wake-up latency against real-time deadlines, and tight size, memory and cost. Power scales with capacitance, voltage squared and frequency, so the notes point at a lower-voltage MCU, deep sleep, and duty-cycling the peripherals. Sleep and clock scaling save energy but add wake-up time, and the device still has to meet its deadlines. The board is small: on the order of a couple of kilobytes of SRAM and a few tens of kilobytes of Flash, so the program has to stay lean. A desktop GPU, a 48 V rail, or the colour of the case is not that list.",
    "explainZh": "三個挑戰係功耗同電池壽命、喚醒延遲對實時限期，同埋體積、記憶體同成本。功耗跟電容、電壓平方同頻率，所以筆記講低電壓 MCU、深睡眠，同埋周邊唔使用就關掉。睡眠同時鐘調低慳電，但喚醒要時間，限期仍然要守到。板好細，SRAM 大約幾 KB、Flash 大約幾十 KB，程式要精簡。桌面 GPU、48 V 電源或者外殼顏色都唔係呢三項。"
  },
  {
    "id": "emb-steps",
    "part": "embedded",
    "source": "2324_1 Q2(a)",
    "stem": "The DC-fan paper lists a five-step embedded design plan. Which order of those five steps is right?",
    "options": [
      {
        "id": "a",
        "text": "System requirements, input/output functions, power requirement and specifications, functions, processing"
      },
      {
        "id": "b",
        "text": "Start with processing hardware choices first, write requirements afterwards, and ignore power limits entirely"
      },
      {
        "id": "c",
        "text": "Draw only a schematic diagram and skip any written requirements, I/O list or power budget"
      },
      {
        "id": "d",
        "text": "Follow compile, link, locate, boot and halt as if those software steps were the embedded design flow"
      }
    ],
    "answer": "a",
    "explainEn": "The five headings, in order, are system requirements, input/output functions, power requirement and specifications, functions, and processing. Requirements come before choosing pins and the supply, and the processing step is how the program uses those inputs and outputs. It is not the BIOS boot order and it is not Fetch, Decode, Execute.",
    "explainZh": "五個標題嘅次序係：系統需求、輸入／輸出功能、電源需求同規格、功能、處理。先講需求，先至揀腳位同電源；處理一步先係程式點用呢啲輸入同輸出。呢個唔係 BIOS 開機次序，亦唔係 Fetch、Decode、Execute。"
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
        "text": "The LED is treated as a sensor merely because it is wired to a pin, and the button is ignored as an input"
      },
      {
        "id": "c",
        "text": "Both the button and the LED are actuators, so both must be driven with analogWrite and never read"
      },
      {
        "id": "d",
        "text": "The button input is obtained by calling myServo.write, which is an actuator API rather than a digital read"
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
        "text": "digitalRead is said to return integers from 0 to 1023 for voltage levels, while analogRead can only report HIGH or LOW like a digital input."
      },
      {
        "id": "c",
        "text": "analogRead is claimed to be legal only on digital pin 13 and unavailable on the dedicated analog input pins A0–A5 of the Uno."
      },
      {
        "id": "d",
        "text": "The Uno ADC is described as only 8-bit returning 0–255, confusing the ADC range with the 0–255 duty range used by analogWrite PWM."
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
        "text": "The moisture variable must never be read again inside the loop, or the ADC hardware will be damaged"
      },
      {
        "id": "c",
        "text": "Every delay call must be deleted, because delay supposedly ignores its millisecond argument completely"
      },
      {
        "id": "d",
        "text": "The loop condition should switch to digitalRead so that a numeric threshold such as 800 still makes sense"
      }
    ],
    "answer": "a",
    "explainEn": "The while test uses the variable moistureValue, not the pin. If the body never executes moistureValue = analogRead(moisturePin), the number stays above 800 and the buzzer never stops. A blink inside that alert is digitalWrite(buzzerPin, HIGH); delay(1000); digitalWrite(buzzerPin, LOW); delay(1000). delay takes milliseconds, so delay(500) is half a second and delay(0.5) is not.",
    "explainZh": "while 睇嘅係變數 moistureValue，唔係隻腳。如果迴圈入面冇再做 moistureValue = analogRead(moisturePin)，個數永遠大過 800，蜂鳴器就停唔到。警報入面嘅閃法係 digitalWrite(buzzerPin, HIGH); delay(1000); digitalWrite(buzzerPin, LOW); delay(1000)。delay 嘅單位係毫秒，所以 delay(500) 先係半秒，delay(0.5) 唔係。"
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
        "text": "An x86 desktop CPU with one shared von Neumann memory space, no on-chip ADC channels, and no AVR-style digital/PWM pin multiplexing as on the Uno."
      },
      {
        "id": "c",
        "text": "A design with an 8-bit program counter only, claiming PWM output on every analog pin A0–A5 and on no digital PWM-capable pins."
      },
      {
        "id": "d",
        "text": "A memory map where the user sketch is stored in volatile SRAM while Flash memory is used only as the volatile call/return stack."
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
        "text": "The coin sorter’s only job is to display the selling price on a screen, while the modem’s only job is to melt the chocolate bar inside the machine."
      },
      {
        "id": "c",
        "text": "Both the coin sorter and the modem are described as water-heating actuators with no sensing, counting or communication role in the vending application."
      },
      {
        "id": "d",
        "text": "The modem is said to replace the microcontroller entirely, so the automatic chocolate vending machine needs no CPU of its own on the control board."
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
    "stem": "A potentiometer on A0 is read so an LED on a PWM pin can get brighter or dimmer. Which combination reads the pot and drives the LED?",
    "options": [
      {
        "id": "a",
        "text": "analogRead(A0) returns 0–1023; map(value, 0, 1023, 0, 255); analogWrite that duty on a PWM pin such as 9."
      },
      {
        "id": "b",
        "text": "digitalRead(A0) returns 0–1023; skip map; analogWrite that same count on PWM pin 9 as the LED duty."
      },
      {
        "id": "c",
        "text": "analogRead(A0) already returns 0–255; analogWrite that count on A4, treating A4 as a PWM pin."
      },
      {
        "id": "d",
        "text": "Skip the read and analogWrite on A0 itself, because the potentiometer pin is a PWM output."
      }
    ],
    "answer": "a",
    "explainEn": "Read the pot with analogRead(A0). The Uno ADC is 10-bit, so the count runs from 0 to 1023 across about 0 V to 5 V. analogWrite does not take that count: PWM duty on the Uno is 0 to 255. Convert with map(value, 0, 1023, 0, 255), then analogWrite(pwmPin, duty). The PWM pins are 3, 5, 6, 9, 10 and 11. A4 and A5 are I²C (SDA and SCL), not PWM, and digitalRead cannot see the in-between pot positions.",
    "explainZh": "用 analogRead(A0) 讀電位器。Uno 嘅 ADC 係 10 位，大約 0 V 到 5 V 對應 0 到 1023。analogWrite 唔收呢個數：Uno 嘅 PWM 佔空比只係 0 到 255。中間用 map(value, 0, 1023, 0, 255)，再 analogWrite(pwmPin, duty)。PWM 腳係 3、5、6、9、10、11。A4 同 A5 係 I²C（SDA、SCL），唔係 PWM。digitalRead 亦睇唔到電位器中間嗰啲位置。"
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
        "text": "The slave device generates SCK, bits are shifted LSB first, and chip-select is an active-high signal wired to analog pin A4 instead of the usual SS pin."
      },
      {
        "id": "c",
        "text": "SPI is redrawn as a single shared bidirectional data wire with no chip-select line and with no separate MOSI and MISO directions between master and slave."
      },
      {
        "id": "d",
        "text": "SPI signalling is equated with USB’s NRZI line coding and is said to need no dedicated shift clock SCK at all on the Arduino header."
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
        "text": "Both 0 and 1 force a high, with no change of level for either bit"
      },
      {
        "id": "d",
        "text": "NRZI names a cache policy, rather than a USB line code at all"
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
        "text": "QPI, the links among cores and from cores to the I/O hubs"
      },
      {
        "id": "b",
        "text": "The memory bus, as if the green arrows were core-to-DRAM"
      },
      {
        "id": "c",
        "text": "PCIe, as if the green arrows were the peripheral links"
      },
      {
        "id": "d",
        "text": "I²C, as if the green arrows were SDA and SCL"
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
        "text": "The transaction layer is still described as a shared parallel multidrop bus identical to classic PCI, moving raw words with no packetisation or flow control."
      },
      {
        "id": "c",
        "text": "The transaction layer’s only stated job is to refresh DRAM capacitors on DIMMs attached beside the root complex, unrelated to load/store packets."
      },
      {
        "id": "d",
        "text": "The transaction layer is equated with the Arduino delay() timing helper, merely renamed for use on desktop PC motherboards."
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
        "text": "The memory bus between a core and DRAM"
      },
      {
        "id": "b",
        "text": "QPI between the cores and the I/O hubs"
      },
      {
        "id": "c",
        "text": "PCIe between the CPU and a peripheral"
      },
      {
        "id": "d",
        "text": "I²C between the MCU and a sensor"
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
    "stem": "On this six-stage pipeline flowchart, which order of stages is right?",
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
        "text": "FI, EI, WO, DI, CO, FO"
      },
      {
        "id": "d",
        "text": "Boot, BIOS, login, halt, reset, DMA"
      }
    ],
    "answer": "a",
    "explainEn": "The six stages in the course figure are fetch instruction (FI), decode instruction (DI), calculate operands (CO), fetch operands (FO), execute instruction (EI), and write the result (WO). That is not the four-step machine cycle, and it is not a boot or refresh sequence. On the unconditional-branch diamond, a taken branch skips the operand and execute stages that the chart marks as skipped.",
    "explainZh": "講義六級流水線嘅次序係：取指 FI、解碼 DI、計運算元 CO、取運算元 FO、執行 EI、寫結果 WO。呢個唔係四步機器週期，亦唔係開機或 refresh。無條件分支鑽石答 Yes 時，圖上標咗跳過嘅運算元同執行級就會被跳過。",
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
        "text": "Fetch operands, execute, and write operand (the stages skipped on the Yes/branch path)"
      },
      {
        "id": "b",
        "text": "Only fetch-instruction and decode are skipped; operand fetch, execute and write still run on a taken branch"
      },
      {
        "id": "c",
        "text": "None of the stages are skipped; the Yes and No exits of the diamond follow an identical pipeline path"
      },
      {
        "id": "d",
        "text": "Only the program-counter update is skipped, while fetch-operands, execute and write-operand still occur"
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
        "text": "WAR: the subtract writes a register that the earlier add still needs to read — which is not this dependence"
      },
      {
        "id": "c",
        "text": "WAW: both instructions write R4 — but here the add writes R1 and the subtract writes R4"
      },
      {
        "id": "d",
        "text": "No hazard at all, on the false claim that pipelining removes every data dependence automatically"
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
        "text": "A loop buffer and an instruction cache are treated as the identical hardware structure sold under two marketing names with no capacity or tagging difference."
      },
      {
        "id": "c",
        "text": "A loop buffer is said to store data operands fetched from memory, while an instruction cache is said to store only DRAM refresh commands for the memory controller."
      },
      {
        "id": "d",
        "text": "An instruction cache is limited to holding a single straight-line loop body next to the CPU and cannot cache any other non-contiguous instruction blocks."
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
        "text": "N − 1 stage-times, and the speedup approaches N"
      },
      {
        "id": "d",
        "text": "k + N + 1 stage-times, and the speedup approaches N"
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
        "text": "The branch waits until the whole data cache has been written back to disk, and only then may it be taken"
      },
      {
        "id": "c",
        "text": "Every branch is assembled as a NOP, so the branch instruction itself is never taken when the program runs"
      },
      {
        "id": "d",
        "text": "The delay slot has to contain another branch, not an independent instruction that runs either way"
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
        "text": "One role of the registers is to be the hard disk, and the other role is to be the keyboard hardware, which replaces register roles with two peripheral devices"
      },
      {
        "id": "c",
        "text": "Both roles store only cache-tag bits, with no space for operands, addresses or control state, which leaves no operands and no program counter in the register set"
      },
      {
        "id": "d",
        "text": "User-visible registers hold the BIOS image, and the control registers hold the compiler source, which stores firmware and source text in the processor registers"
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
        "text": "Condition codes are claimed to remove every pipeline data hazard and to lengthen the pipeline for free without any extra flag hardware or dependences."
      },
      {
        "id": "c",
        "text": "Condition-code / flag bits are said to replace the program counter entirely, so conditional branches no longer need a next-instruction address in the PC."
      },
      {
        "id": "d",
        "text": "Flag bits are said to live only inside the hard-disk image of the OS, so they cannot influence a conditional branch decision inside the CPU."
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
        "text": "The operating system is another peripheral chip, and the raw hardware is what schedules processes and files, which makes the silicon schedule work and turns the OS into a plug-in chip"
      },
      {
        "id": "c",
        "text": "Hardware and the operating system are unrelated, and the OS is not allowed to touch a device or a driver, which cuts the OS off from the drivers it uses to run devices"
      },
      {
        "id": "d",
        "text": "The hardware is just another program, stored in the same source file as the operating system, which treats the circuit board as source code compiled next to the kernel"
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
        "text": "High-level language is described as one-to-one with machine code and therefore the usual choice when a sketch needs exact pin-level timing control, even though one statement usually becomes many instructions rather than a language that expands one line into many instructions"
      },
      {
        "id": "c",
        "text": "Assembly language is claimed to be portable across every CPU architecture without rewriting mnemonics or using a different assembler/toolchain, so the same source would assemble for a different ISA unchanged with no new mnemonics when the processor changes"
      },
      {
        "id": "d",
        "text": "Machine language is said to need a high-level compiler before it can run, while assembly is said to need none of the underlying processor hardware, as though binary opcodes were not already executable by the CPU even though machine code is already the form the CPU runs"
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
        "text": "Using an object removes the need for SCK, MOSI, MISO and SS, so those SPI wires can be left off the board"
      },
      {
        "id": "c",
        "text": "An SPI object always slows the sketch and permanently blocks every later sketch from calling the bus"
      },
      {
        "id": "d",
        "text": "The object replaces both the assembler toolchain and the physical CPU inside the microcontroller"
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
        "text": "First fit takes the largest hole, best fit takes the first hole that appears, and worst fit takes a hole that is too small"
      },
      {
        "id": "c",
        "text": "First fit, best fit and worst fit are three cache replacement rules, and they are the same policy as least recently used"
      },
      {
        "id": "d",
        "text": "Those three fit rules look for a hole only inside ROM, which cannot be written once the board is out in the field"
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
        "text": "Paging is renamed as merely another label for the tag field inside a direct-mapped cache, not a virtual-memory page-to-frame scheme."
      },
      {
        "id": "c",
        "text": "Pages are described as variable-sized holes selected only by the worst-fit contiguous allocator, rather than fixed-size pages mapped to frames."
      },
      {
        "id": "d",
        "text": "Paging’s purpose is stated as storing the BIOS firmware image inside the accumulator register of the CPU instead of in non-volatile memory."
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
        "text": "Logical, arithmetic and rotate shifts all fill the empty bits with the sign bit, and none of them wraps"
      },
      {
        "id": "c",
        "text": "A rotate discards the bit that falls off, and a logical shift wraps that same bit around to the other end"
      },
      {
        "id": "d",
        "text": "Logical shift, arithmetic shift and rotate are three cache-mapping functions, not three bit operations"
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
        "text": "Operand store, data operation and operand fetch — later execute-side states rather than the early IF/ID group"
      },
      {
        "id": "c",
        "text": "Boot, login and shutdown — operating-system session steps rather than instruction-cycle micro-states"
      },
      {
        "id": "d",
        "text": "FI, WO and DI alone in that scrambled order, omitting address calculation and decoding as listed"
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
        "text": "Random access is redefined so it can only ever read the next sequential record, and associative access is dismissed as merely the name of a clock pin, so any-location access and content search are both denied and a cache tag lookup would not be called random or associative"
      },
      {
        "id": "c",
        "text": "Direct access is redefined to mean the CPU is built without an address bus and therefore cannot name a block or record location at all, and a block number can never be supplied by the program so the program could not even name the record it wants"
      },
      {
        "id": "d",
        "text": "Sequential, direct, random and associative are listed as four cache replacement algorithms rather than methods of locating stored records, so tag search in a cache would not count as associative instead of four ways of finding a stored record"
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
        "text": "Both one’s and two’s complement keep two zeros, and their representable signed ranges are identical for n bits"
      },
      {
        "id": "c",
        "text": "Two’s complement encoding is unable to represent any negative value, only magnitudes and a sign flag elsewhere"
      },
      {
        "id": "d",
        "text": "One’s complement of a value is formed by adding 1 without first inverting the bits — which is not the definition"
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
        "text": "IEEE 754 is redefined here as a cache replacement policy such as LRU or FIFO"
      },
      {
        "id": "c",
        "text": "IEEE 754 is redefined as the Arduino API function that reads a digital pin level"
      },
      {
        "id": "d",
        "text": "IEEE 754 is redefined as a four-wire SPI operating mode rather than a floating-point format"
      }
    ],
    "answer": "a",
    "explainEn": "The 2020/21 paper asks for a numeric decode of a hex pattern such as 41700000. That arithmetic is intentionally not drilled here. What you should still recognise is the three fields: sign, biased exponent, and fraction.",
    "explainZh": "20/21 嗰題要將一個十六進制位元樣式譯成浮點數，呢種計數呢度故意唔練。要認得嘅係三個欄位：符號、帶偏移嘅指數、同尾數。"
  },
  {
    "id": "trap-fetch-store-always",
    "part": "cycle",
    "source": "Checklist machine cycle Store trap; NonCalc A-MUST",
    "stem": "Which statement about the Store stage of the machine cycle is right?",
    "options": [
      {
        "id": "a",
        "text": "Store always writes the ALU result back to main memory after every instruction, even for a pure register compare"
      },
      {
        "id": "b",
        "text": "Store writes a result back to memory only when the instruction needs that write; many instructions skip it"
      },
      {
        "id": "c",
        "text": "Store is the same step as Decode, and both update the program counter together"
      },
      {
        "id": "d",
        "text": "Store is performed by the BIOS before Fetch copies Mem[PC] into the instruction register"
      }
    ],
    "answer": "b",
    "explainEn": "The cycle to recite is Fetch, Decode, Execute, Store, but Store is not automatic on every instruction. Store writes a result back to memory only when the instruction needs that write. A compare or a branch often has nothing to store. Treating Store as a mandatory memory write after every opcode, or equating it with Decode, is the trap.",
    "explainZh": "要背嘅週期係 Fetch、Decode、Execute、Store，但 Store 唔係每條指令都自動做。只有指令需要將結果寫返記憶體，先會 Store。比較或分支好多時冇嘢可存。將 Store 當成每條操作碼之後必寫記憶體，或者將佢等同 Decode，就係陷阱。"
  },
  {
    "id": "trap-pc-vs-ir-roles",
    "part": "cycle",
    "source": "Checklist PC/IR/AC roles; 2526_2 C2(a)",
    "stem": "Which pair correctly matches register to role in the fetch–decode path?",
    "options": [
      {
        "id": "a",
        "text": "PC holds the opcode being decoded; IR holds the address of the next instruction"
      },
      {
        "id": "b",
        "text": "IR holds the address of the next instruction; AC holds the opcode bits during Decode"
      },
      {
        "id": "c",
        "text": "PC holds the address of the next instruction to fetch; IR holds the instruction currently being examined"
      },
      {
        "id": "d",
        "text": "AC holds the address of the next instruction; PC holds the ALU result during Decode"
      }
    ],
    "answer": "c",
    "explainEn": "The program counter holds the address of the next instruction to fetch. The instruction register holds the instruction the control unit is examining. After fetch, those are different values: the IR has the current instruction and the PC has already moved on. Putting the opcode in the PC, or the next address in the IR, swaps the two registers.",
    "explainZh": "程式計數器放住下一條要攞嘅指令位址。指令暫存器放住控制單元正在睇嘅指令。Fetch 之後兩個值唔同：IR 係而家呢條，PC 已經指去下一條。將操作碼放進 PC，或者將下一條位址放進 IR，就係將兩個暫存器對調。"
  },
  {
    "id": "trap-cu-vs-alu",
    "part": "structure",
    "source": "NonCalc A-MUST Control Unit vs ALU",
    "stem": "What is the Control Unit’s job compared with the ALU?",
    "options": [
      {
        "id": "a",
        "text": "The Control Unit performs all arithmetic and logic itself, while the ALU only directs buses, clocks and memory strobes without computing."
      },
      {
        "id": "b",
        "text": "The Control Unit directs and coordinates most computer operations; the ALU performs mathematical and logical operations"
      },
      {
        "id": "c",
        "text": "Both the Control Unit and the ALU only refresh DRAM capacitors and never take part in instruction decoding or arithmetic."
      },
      {
        "id": "d",
        "text": "The ALU is said to store the BIOS firmware image, while the Control Unit is only a secondary-storage disk controller block."
      }
    ],
    "answer": "b",
    "explainEn": "The control unit directs and coordinates most operations: it decodes the instruction and asserts the bus and register controls. The ALU performs the mathematical and logical operations. The trap is giving the arithmetic to the control unit and the sequencing to the ALU. Neither block stores the BIOS, and neither exists only to refresh DRAM.",
    "explainZh": "控制單元指揮同協調大部分操作：解碼指令，再發出匯流排同暫存器嘅控制訊號。ALU 先負責數學同邏輯運算。陷阱係將計數交俾控制單元、將排序交俾 ALU。兩個都唔係用來存 BIOS，亦唔係只為 DRAM refresh 而存在。"
  },
  {
    "id": "trap-four-components-swap",
    "part": "structure",
    "source": "NonCalc PP-C1 four structural components",
    "stem": "Which list is the four main structural components of a computer?",
    "options": [
      {
        "id": "a",
        "text": "CPU, main memory, I/O module, and the system bus"
      },
      {
        "id": "b",
        "text": "Compiler, linker, loader, and the debugger"
      },
      {
        "id": "c",
        "text": "Fetch, Decode, Execute, and Store stages"
      },
      {
        "id": "d",
        "text": "SRAM, DRAM, EEPROM, and Flash cells"
      }
    ],
    "answer": "a",
    "explainEn": "The four structural components are the CPU, main memory, the I/O module, and the system interconnection (the system bus). A compiler toolchain, the four machine-cycle stages, and the SRAM/DRAM/EEPROM/Flash family are other lists from the same course. They are not the top-level hardware blocks.",
    "explainZh": "四個結構組件係 CPU、主記憶體、I/O 模組，同系統互連（系統匯流排）。編譯工具鏈、機器週期四步，同 SRAM／DRAM／EEPROM／Flash 家族都係同一科嘅其他清單，唔係頂層硬件四大件。"
  },
  {
    "id": "trap-harvard-von",
    "part": "structure",
    "source": "Checklist Slot 5 Harvard; ATmega328P",
    "stem": "ATmega328P uses a Harvard architecture. What does that mean here?",
    "options": [
      {
        "id": "a",
        "text": "Program instructions and data share one common memory space and one bus, which is the classic von Neumann arrangement rather than Harvard"
      },
      {
        "id": "b",
        "text": "Program memory (Flash) and data memory (SRAM) are separate address spaces, so instruction fetch and data access can use different paths"
      },
      {
        "id": "c",
        "text": "There is no program counter on the chip, and every instruction is stored only in EEPROM with no Flash program space"
      },
      {
        "id": "d",
        "text": "Harvard is redefined as a chip that has no interrupts and that can use only programmed I/O polling forever"
      }
    ],
    "answer": "b",
    "explainEn": "Harvard architecture gives the program and the data separate memories, so an instruction fetch and a data access can use different paths. On the ATmega328P the program is in Flash and the data is in SRAM. Von Neumann uses one shared memory and one path for both. A chip with no program counter, or with only programmed I/O, is not what Harvard means here.",
    "explainZh": "哈佛架構將程式同資料放喺分開嘅記憶體，所以取指同讀寫資料可以行唔同路徑。ATmega328P 嘅程式喺 Flash，資料喺 SRAM。馮紐曼係程式同資料共用一個記憶體、同一條路。冇程式計數器，或者只可以程式控制 I/O，都唔係呢度講嘅哈佛架構。"
  },
  {
    "id": "trap-bios-creates-os",
    "part": "boot",
    "source": "Checklist BIOS five steps; NonCalc PP-C3",
    "stem": "Which of these claims about BIOS and the operating system is false?",
    "options": [
      {
        "id": "a",
        "text": "BIOS is firmware in ROM that checks hardware and then loads the OS from secondary storage into RAM"
      },
      {
        "id": "b",
        "text": "After the hardware check, the BIOS itself compiles a brand-new operating system from source code on the desktop"
      },
      {
        "id": "c",
        "text": "The BIOS can look for a boot device and transfer control to the OS once the OS image is in RAM"
      },
      {
        "id": "d",
        "text": "At power-on, RAM is empty, so startup code must come from non-volatile firmware such as BIOS ROM"
      }
    ],
    "answer": "b",
    "explainEn": "The false claim is that the BIOS compiles a new operating system from source on the desktop. BIOS is firmware in ROM. It checks the computer, finds an existing OS image on secondary storage, loads that image into RAM, and transfers control. RAM cannot hold the OS while the power is off, so the image has to come from the disk or SSD. The BIOS does not write the OS, and the OS does not run first and then create the BIOS.",
    "explainZh": "錯嘅一句係話 BIOS 喺桌面由原始碼編譯一個新作業系統。BIOS 係 ROM 入面嘅韌體。佢檢查部電腦，喺二級儲存搵一個已經存在嘅 OS 映像，載入 RAM，再交控制權。斷電時 RAM 留唔住 OS，所以映像一定來自磁碟或 SSD。BIOS 唔會寫出 OS，OS 亦唔會先行再造 BIOS。"
  },
  {
    "id": "trap-ram-keeps-os-off",
    "part": "boot",
    "source": "Checklist secondary storage vs RAM",
    "stem": "While the machine is powered off, where do the OS, programs and user files remain?",
    "options": [
      {
        "id": "a",
        "text": "In volatile RAM, which keeps every bit without refresh when power is removed"
      },
      {
        "id": "b",
        "text": "Only inside the ALU’s condition-code flags"
      },
      {
        "id": "c",
        "text": "In secondary storage such as a hard disk or SSD, which is non-volatile"
      },
      {
        "id": "d",
        "text": "On the address bus wires, which store the last packet indefinitely"
      }
    ],
    "answer": "c",
    "explainEn": "RAM is volatile, so the OS, programs and files do not survive power-off. They stay on secondary storage, a hard disk or SSD, which is non-volatile, larger and cheaper per bit. At boot, BIOS loads the part that is needed into RAM. The ALU flags and the address-bus wires do not store the file system.",
    "explainZh": "RAM 係揮發性，所以 OS、程式同檔案斷電就唔會留低。佢哋留喺二級儲存，即硬碟或 SSD，非揮發、容量大、每位平。開機時 BIOS 先將需要嘅部分載入 RAM。ALU 旗標同位址匯流排嘅線都唔會儲住檔案系統。"
  },
  {
    "id": "trap-onepass-forward",
    "part": "formats",
    "source": "Checklist one-pass vs two-pass; NonCalc formats",
    "stem": "A source line refers to a label that is defined later in the file. Which assembler handles that cleanly?",
    "options": [
      {
        "id": "a",
        "text": "A pure one-pass assembler, because a single left-to-right scan already knows every future label address"
      },
      {
        "id": "b",
        "text": "A two-pass assembler: pass 1 builds the symbol table including forward labels; pass 2 emits the object code"
      },
      {
        "id": "c",
        "text": "Neither; forward references are illegal in every assembly language used in this course"
      },
      {
        "id": "d",
        "text": "Only the BIOS ROM assembler, which rewrites labels during the hardware POST check"
      }
    ],
    "answer": "b",
    "explainEn": "A forward reference is a label used before the line that defines it. A two-pass assembler handles it cleanly: pass 1 records every label and its location-counter address in the symbol table, and pass 2 emits the opcode and fills in that address. A pure one-pass scan has not seen the later definition yet, so it cannot fill the address without a later fix-up. Forward references are not illegal, and the BIOS POST does not resolve them.",
    "explainZh": "向前引用即係標籤用咗先，定義喺後面。兩遍組譯器處理得乾淨：第一遍將每個標籤同位址計數器寫入符號表，第二遍先出操作碼並填上個位址。純粹一遍由左掃到右，未見過後面嘅定義，唔做事後修補就填唔到位址。向前引用唔係非法，BIOS 自檢亦唔會幫你解標籤。"
  },
  {
    "id": "trap-address-formats",
    "part": "formats",
    "source": "Checklist 0/1/2/3-address shapes; Slot 3",
    "stem": "In a 0-address instruction format, where do the operands normally come from?",
    "options": [
      {
        "id": "a",
        "text": "Three memory addresses written in the instruction word"
      },
      {
        "id": "b",
        "text": "A stack: the ALU pops its inputs and pushes the result"
      },
      {
        "id": "c",
        "text": "One named register, with the accumulator unused"
      },
      {
        "id": "d",
        "text": "The BIOS interrupt table, read on every ALU operation"
      }
    ],
    "answer": "b",
    "explainEn": "A 0-address instruction does not name the operands in the instruction word. They come from a stack: the ALU pops the values it needs and pushes the result. One-address form names one location and uses the accumulator for the other. Two-address and three-address forms name two or three locations. Three explicit memory addresses are the 3-address form, not the stack form.",
    "explainZh": "0-address 指令唔喺指令字入面寫運算元。運算元來自堆疊：ALU 彈出需要嘅值，再將結果壓返入去。一位址寫一個位置，另一個用累加器。兩位址同三位址就寫兩個或三個位置。指令入面有三個明確記憶體位址，係 3-address，唔係堆疊機。"
  },
  {
    "id": "trap-sram-dram-refresh",
    "part": "memory",
    "source": "Checklist SRAM vs DRAM; NonCalc Cat memory",
    "stem": "Why does DRAM need refresh, while SRAM does not?",
    "options": [
      {
        "id": "a",
        "text": "DRAM stores each bit on a capacitor that leaks charge, so cells must be rewritten periodically; SRAM uses flip-flops that hold state as long as power is applied"
      },
      {
        "id": "b",
        "text": "SRAM stores each bit on a leaky capacitor that needs periodic refresh, while DRAM uses static flip-flops — the capacitor/flip-flop roles are swapped"
      },
      {
        "id": "c",
        "text": "Neither SRAM nor DRAM needs refresh of any kind because both are non-volatile like mask ROM after power is removed"
      },
      {
        "id": "d",
        "text": "DRAM refresh cycles are required only when the CPU is halted in Reset and never during normal instruction execution"
      }
    ],
    "answer": "a",
    "explainEn": "DRAM stores the bit as charge on a capacitor. The charge leaks, so every cell must be read and written back periodically. That is the refresh. SRAM stores the bit in a flip-flop, which holds the value as long as power is applied, so it does not need a refresh. SRAM is still volatile. The trap is giving the capacitor to SRAM, or saying neither technology needs a refresh because both are like mask ROM.",
    "explainZh": "DRAM 將位元存成電容上嘅電荷。電荷會漏，所以每個儲存格都要週期讀出再寫返，呢個就係 refresh。SRAM 用翻轉器，有電就穩陣，所以唔使 refresh。SRAM 一樣會揮發。陷阱係將電容安喺 SRAM 身上，或者話兩種都唔使 refresh，當佢哋係 Mask ROM。"
  },
  {
    "id": "trap-rom-family-erase",
    "part": "memory",
    "source": "Checklist ROM/PROM/EPROM/EEPROM/Flash",
    "stem": "ROM, PROM, EPROM, EEPROM and Flash do not erase the same way. Which statement is right?",
    "options": [
      {
        "id": "a",
        "text": "PROM is factory mask-programmed and can still be erased with UV light many times in the field like EPROM — mixing ROM/PROM/EPROM rules"
      },
      {
        "id": "b",
        "text": "EPROM is erased electrically one byte at a time like EEPROM, while EEPROM is the device that needs a UV eraser window — erase methods swapped"
      },
      {
        "id": "c",
        "text": "Flash is a form of EEPROM-style memory typically erased in blocks/sectors, not one bit at a time like the smallest EEPROM updates"
      },
      {
        "id": "d",
        "text": "Every member of the ROM family loses its contents whenever power is removed, as if they were volatile SRAM or DRAM cells"
      }
    ],
    "answer": "c",
    "explainEn": "Flash is erased electrically in blocks or sectors. It is not erased one bit at a time the way a byte-wide EEPROM update can be, and it is not a UV part. PROM is one-time programmable, not a UV-erasable part you can rewrite in the field. EPROM is the ultraviolet, whole-chip erase. EEPROM is the electrical byte erase. None of these ROM-family parts lose their contents just because power is removed.",
    "explainZh": "Flash 用電按區塊或扇區擦。唔係好似 EEPROM 咁可以逐個 byte 改，亦唔係紫外光元件。PROM 只可以寫一次，唔係出貨後用紫外光擦完再寫。EPROM 先係紫外光、成粒擦。EEPROM 先係用電逐 byte 擦。ROM 家族斷電都唔會好似 RAM 咁冇晒內容。"
  },
  {
    "id": "trap-temporal-spatial",
    "part": "memory",
    "source": "Checklist locality Temporal/Spatial",
    "stem": "A loop reuses the same induction variable many times, while nearby array elements are touched in order. Which locality labels match?",
    "options": [
      {
        "id": "a",
        "text": "Reusing the same variable is spatial locality; touching nearby array elements is temporal locality"
      },
      {
        "id": "b",
        "text": "Reusing the same variable is temporal locality; touching nearby array elements is spatial locality"
      },
      {
        "id": "c",
        "text": "Both behaviours are only called compulsory misses, never locality"
      },
      {
        "id": "d",
        "text": "Temporal locality means the cache tag must equal the DRAM refresh counter"
      }
    ],
    "answer": "b",
    "explainEn": "Temporal locality means a location used now is likely to be used again soon. The loop variable is the example, and a cache keeps that hot value. Spatial locality means nearby addresses are likely to be used soon. Walking an array in order is the example, and a multi-word cache block brings the neighbour in on the miss. Swapping the two names is the trap. Neither behaviour is “only a compulsory miss”.",
    "explainZh": "時間局部性係而家用緊嘅位置好快會再用。迴圈變數就係例子，快取留住呢個熱門值。空間局部性係附近位址好快會用到。順序讀陣列就係例子，快取一塊有幾個字，未命中時會一併帶入隔離嗰個。將兩個名對調就係陷阱。兩種都唔係「只可以叫強制未命中」。"
  },
  {
    "id": "trap-lru-fifo-lfu",
    "part": "cache",
    "source": "Checklist LRU/FIFO/LFU names",
    "stem": "LRU, FIFO and LFU do not choose the same victim. Which description of the three policies is right?",
    "options": [
      {
        "id": "a",
        "text": "LRU removes the line brought in earliest ignoring recent hits, while FIFO removes the least-recently used line — the LRU/FIFO definitions are swapped"
      },
      {
        "id": "b",
        "text": "LFU always removes the newest line in the set, while LRU is redefined as a pure frequency counter — both definitions are wrong"
      },
      {
        "id": "c",
        "text": "LRU removes the least-recently used line; FIFO removes the oldest line in arrival order; LFU removes the least-frequently used line"
      },
      {
        "id": "d",
        "text": "LRU, FIFO and LFU are treated as three names for one identical random-eviction policy with no difference in victim choice"
      }
    ],
    "answer": "c",
    "explainEn": "LRU removes the block that has not been accessed for the longest time. FIFO removes the block that has been in the cache the longest, even if it was used a moment ago. LFU removes the block that has been accessed the fewest times overall. They are three different rules, not three names for random replacement. Swapping “oldest arrival” with “least recently used” is the usual mistake.",
    "explainZh": "LRU 踢最耐冇被存取嘅塊。FIFO 踢喺快取入面待得最耐嘅塊，就算啱啱先用過都一樣。LFU 踢總共被存取次數最少嘅塊。三個係唔同規則，唔係隨機替換嘅三個名。將「最早入嚟」同「最耐冇用」對調就係常見錯。"
  },
  {
    "id": "trap-cache-fields-swap",
    "part": "cache",
    "source": "Cache address fields; direct mapping figure",
    "stem": "In a simplified cache address split (tag | index/set | offset), what does the offset field select?",
    "options": [
      {
        "id": "a",
        "text": "Which cache set or line the block is allowed to enter"
      },
      {
        "id": "b",
        "text": "Whether DRAM must run a refresh on this cycle"
      },
      {
        "id": "c",
        "text": "The byte or word inside the block after the line is found"
      },
      {
        "id": "d",
        "text": "The opcode of the instruction that caused the miss"
      }
    ],
    "answer": "c",
    "explainEn": "A cache address splits into tag, index (or set), and offset. The index selects the line or set. The tag is compared to see whether the line holds the block you asked for. The offset selects the byte or word inside that block once the line is known. The offset does not choose the set, it is not a DRAM-refresh flag, and it is not the opcode of the instruction that missed.",
    "explainZh": "快取位址分成 tag、index（或 set）同 offset。Index 揀行或組。Tag 用嚟比較呢行係咪你要嗰塊。行已經搵到之後，offset 先揀塊入面邊一個 byte 或字。Offset 唔係用來揀組，唔係 DRAM refresh 旗標，亦唔係導致未命中嗰條指令嘅操作碼。"
  },
  {
    "id": "trap-dma-vs-programmed",
    "part": "io",
    "source": "Checklist Programmed I/O | Interrupt | DMA",
    "stem": "In DMA transfers of a large block, who moves the data words on the bus?",
    "options": [
      {
        "id": "a",
        "text": "The CPU still executes a load or store for every word of the block; DMA is explained as merely a faster cable to the printer"
      },
      {
        "id": "b",
        "text": "The DMA controller steers the block transfer between memory and the device, so the CPU is not tied up moving each word"
      },
      {
        "id": "c",
        "text": "The BIOS ROM copies each word during POST and then disables the DMA controller forever after the first operating-system boot"
      },
      {
        "id": "d",
        "text": "DMA is redefined so the device writes each payload directly into the instruction register instead of into memory buffers"
      }
    ],
    "answer": "b",
    "explainEn": "In a DMA block transfer the DMA controller moves the words between the device and memory. The CPU sets up the address, the count and the direction, then leaves the loop. Programmed I/O is the mode where the CPU still executes a load or store for every word. DMA is not a faster printer cable, it does not write each byte into the instruction register, and the BIOS does not copy the block during every later transfer.",
    "explainZh": "DMA 搬一大塊時，係 DMA 控制器喺裝置同記憶體之間搬每個字。CPU 先設定位址、數量同方向，然後離開個迴圈。程式控制 I/O 先係 CPU 仍然每個字都做一次讀或寫。DMA 唔係一條快啲嘅印表機線，亦唔會將每個 byte 寫入指令暫存器，BIOS 亦唔會喺之後每次傳送都親自抄成塊。"
  },
  {
    "id": "trap-isolated-mmio",
    "part": "io",
    "source": "Checklist Isolated vs Memory-mapped I/O",
    "stem": "How does isolated (separate) I/O differ from memory-mapped I/O?",
    "options": [
      {
        "id": "a",
        "text": "Isolated I/O gives devices a separate address space and special I/O instructions; memory-mapped I/O places device registers in the same address space as memory and uses ordinary loads/stores"
      },
      {
        "id": "b",
        "text": "Memory-mapped I/O is said to forbid the CPU from ever reading a device, while isolated I/O maps every device register into Flash program space, so ordinary loads would be forbidden and Flash would hold device registers and a normal load could not touch a device"
      },
      {
        "id": "c",
        "text": "Isolated I/O and memory-mapped I/O are declared identical, with the course using two names for the exact same bus cycle and address space, so separate I/O space and special IN/OUT instructions would not exist with no separate I/O instructions anywhere"
      },
      {
        "id": "d",
        "text": "Isolated I/O is said to work only with DMA engines, while memory-mapped I/O is said to work only with programmed polling loop, so the addressing scheme would be confused with who moves the bytes and not as two ways of laying out device addresses"
      }
    ],
    "answer": "a",
    "explainEn": "Isolated I/O gives devices their own address space and special I/O instructions such as IN and OUT. Memory-mapped I/O places device registers in the same address space as memory, so an ordinary load or store touches them. An ordinary load from 0xF0004 that reads a device status register is memory-mapped, not isolated. The two schemes are not the same bus cycle under two names, and neither one is defined as “only DMA” or “only polling”.",
    "explainZh": "獨立 I/O 畀裝置自己嘅位址空間，要用 IN、OUT 呢類特別 I/O 指令。記憶體對映 I/O 將裝置暫存器放喺同記憶體一樣嘅位址空間，普通 load 或 store 就接觸到。用普通 load 讀 0xF0004 嘅裝置狀態，係記憶體對映，唔係獨立 I/O。兩種唔係同一個匯流排週期嘅兩個名，亦唔係「只可以 DMA」或「只可以輪詢」。"
  },
  {
    "id": "trap-irq-classes",
    "part": "interrupt",
    "source": "Checklist four interrupt classes",
    "stem": "A divide-by-zero during instruction execution is which interrupt class?",
    "options": [
      {
        "id": "a",
        "text": "A divide-by-zero is labelled a timer interrupt from a periodic OS tick, which confuses program exceptions with timer events"
      },
      {
        "id": "b",
        "text": "A divide-by-zero is labelled an I/O interrupt from a disk controller completion signal, mixing program and I/O classes"
      },
      {
        "id": "c",
        "text": "Program interrupt caused by a condition in instruction execution (overflow, divide-by-zero, illegal op, bad reference)"
      },
      {
        "id": "d",
        "text": "A divide-by-zero is labelled a hardware-failure interrupt such as power-fail or memory parity, which is a different class"
      }
    ],
    "answer": "c",
    "explainEn": "A divide-by-zero, an overflow, an illegal instruction or a bad memory reference comes from executing an instruction, so it is a program interrupt. A timer interrupt comes from a timer inside the processor. An I/O interrupt comes from a controller, for example a disk transfer that has finished. A hardware-failure interrupt covers power failure and memory parity. Divide-by-zero is not a timer tick, not a disk completion, and not a parity error.",
    "explainZh": "除零、溢位、非法指令或錯誤記憶體引用，都係執行指令時出現，所以係程式中斷。計時器中斷來自處理器入面嘅計時器。I/O 中斷來自控制器，例如磁碟傳送完成。硬件故障中斷包括斷電同記憶體同位錯誤。除零唔係計時器滴答，唔係磁碟完成，亦唔係同位錯誤。"
  },
  {
    "id": "trap-scan-code-not-letter",
    "part": "interrupt",
    "source": "Checklist keyboard eight steps; scan code trap",
    "stem": "Right after a keypress, what does the keyboard chip produce?",
    "options": [
      {
        "id": "a",
        "text": "The Unicode letter A, already finished for the GPU, with no scan code and no operating-system step still to do"
      },
      {
        "id": "b",
        "text": "A scan code (bit pattern) that is not yet the character; the OS later maps it using the keyboard layout"
      },
      {
        "id": "c",
        "text": "A finished font bitmap that skips the I/O module and the application and goes straight toward the screen"
      },
      {
        "id": "d",
        "text": "A DMA descriptor that copies the operating system out of RAM and writes it into the BIOS ROM"
      }
    ],
    "answer": "b",
    "explainEn": "Right after the keypress, the keyboard chip has produced a scan code: a bit pattern for which key moved, not the character “A” and not a font bitmap. The OS later maps that scan code through the keyboard layout to Unicode and gives it to the application. The application and the font then make the glyph the GPU puts on the screen. A DMA descriptor that stores the OS into ROM is a different mechanism and is not what the keyboard emits.",
    "explainZh": "啱撳完掣，鍵盤晶片出嘅係掃描碼：邊個掣郁咗嘅位元圖案，仲未係字母「A」，亦未係字形點陣。OS 之後先按鍵盤佈局將掃描碼轉成 Unicode，交俾應用程式。程式同字型先造出 GPU 顯示嘅字形。用 DMA 描述符將 OS 寫入 ROM 係另一件事，鍵盤唔會出呢樣。"
  },
  {
    "id": "trap-analogread-range",
    "part": "embedded",
    "source": "Checklist Arduino analogRead; Slot 2",
    "stem": "On a standard Arduino Uno, what does analogRead return for a pin?",
    "options": [
      {
        "id": "a",
        "text": "An integer from 0 to 1023 representing the 10-bit ADC reading of the pin voltage"
      },
      {
        "id": "b",
        "text": "Only HIGH or LOW, the same pair of results that digitalRead returns from an input pin"
      },
      {
        "id": "c",
        "text": "A voltage already converted to floating-point volts, with no 0-to-1023 ADC count"
      },
      {
        "id": "d",
        "text": "A servo angle from 0 to 180 degrees, the value Servo.write would take"
      }
    ],
    "answer": "a",
    "explainEn": "On a standard Uno, analogRead uses the 10-bit ADC and returns an integer from 0 to 1023 for a pin voltage from about 0 V to 5 V. digitalRead returns only HIGH or LOW. analogWrite is a different function: PWM duty from 0 to 255. Servo.write takes an angle, often 0 to 180, and does not read a pin. Mixing those four calls is why a soil-moisture threshold of 600 cannot be tested with digitalRead.",
    "explainZh": "標準 Uno 上，analogRead 用 10 位 ADC，腳位電壓大約 0 V 到 5 V 會回傳 0 到 1023。digitalRead 只回 HIGH 或 LOW。analogWrite 係另一個函數，PWM 佔空比 0 到 255。Servo.write 收角度，多數 0 到 180，唔係讀腳。所以泥土濕度門檻 600 唔可以用 digitalRead 嚟比較。撈亂呢四個呼叫就係陷阱。"
  },
  {
    "id": "trap-sensor-actuator",
    "part": "embedded",
    "source": "Checklist sensor vs actuator; Slot 2",
    "stem": "A push-button and a motor are wired to an Arduino. Which pairing of sensor and actuator is right?",
    "options": [
      {
        "id": "a",
        "text": "A sensor outputs the energy that moves a mechanism, and an actuator only measures a physical quantity"
      },
      {
        "id": "b",
        "text": "A sensor measures a physical quantity and feeds the MCU; an actuator takes a control signal and affects the physical world"
      },
      {
        "id": "c",
        "text": "Sensors and actuators are the same kind of part, and both are only Flash memory devices on the board"
      },
      {
        "id": "d",
        "text": "An actuator is always sampled with analogRead, and a sensor is always commanded with Servo.write"
      }
    ],
    "answer": "b",
    "explainEn": "A sensor measures something in the world and feeds the microcontroller: a button, a soil probe, an LDR, a PIR. An actuator takes a control signal and changes the world: a motor, an LED, a buzzer, a servo. The button is read, often with digitalRead. The motor or servo is driven, with digitalWrite or Servo.write. Swapping those roles, or reading a motor with analogRead and driving a button with Servo.write, is the trap.",
    "explainZh": "感測器量度外界再交俾微控制器：按鈕、泥土探針、光敏、PIR。致動器收控制訊號再改變外界：馬達、LED、蜂鳴器、舵機。按鈕係讀，多數用 digitalRead。馬達或舵機係驅動，用 digitalWrite 或 Servo.write。對調角色，或者用 analogRead 讀馬達、用 Servo.write 驅動按鈕，就係陷阱。"
  },
  {
    "id": "trap-spi-who-clocks",
    "part": "serial",
    "source": "SPI timing figure; serial lecture",
    "stem": "In SPI, which device drives the serial clock (SCK)?",
    "options": [
      {
        "id": "a",
        "text": "The selected slave always generates SCK, and the master only listens"
      },
      {
        "id": "b",
        "text": "The master drives SCK; slaves shift data in step with that clock"
      },
      {
        "id": "c",
        "text": "SCK is produced by the USB host controller even when SPI is used alone"
      },
      {
        "id": "d",
        "text": "Neither side uses a clock; SPI is purely asynchronous like classic RS-232 with no timing"
      }
    ],
    "answer": "b",
    "explainEn": "SPI is synchronous. The master drives SCK, and the selected slave shifts data on that clock. MOSI and MISO move on the same edges, MSB first. The slave does not invent the clock, and SPI is not the asynchronous start-bit scheme used by classic RS-232. USB’s clocking is a different bus.",
    "explainZh": "SPI 係同步。SCK 由 master 驅動，被選中嘅 slave 跟住個時鐘移位。MOSI 同 MISO 喺同一組邊緣移動，MSB 先行。Slave 唔會自己出時鐘。SPI 亦唔係舊式 RS-232 嗰種冇共用時鐘、靠起始位嘅非同步傳法。USB 嘅時鐘係另一條匯流排。"
  },
  {
    "id": "trap-pcie-vs-qpi",
    "part": "serial",
    "source": "Multicore buses figure; PCIe vs QPI",
    "stem": "In the multicore-bus picture used in this course, what is QPI mainly for compared with PCIe?",
    "options": [
      {
        "id": "a",
        "text": "QPI links processors/sockets for coherent interconnect; PCIe is a high-speed peripheral interconnect replacing older PCI"
      },
      {
        "id": "b",
        "text": "QPI is only a printer cable, and PCIe is the Arduino function that reads an analog pin voltage"
      },
      {
        "id": "c",
        "text": "PCIe is the coherent link between CPU sockets, and QPI is the legacy parallel bus that attaches a GPU"
      },
      {
        "id": "d",
        "text": "QPI and PCIe are two names for one SPI mode, and both reduce to a single chip-select wire"
      }
    ],
    "answer": "a",
    "explainEn": "On the multicore drawing, QPI is the point-to-point link between processors or between a processor and an I/O hub, used as the coherent interconnect. PCIe is the high-speed peripheral interconnect that replaced shared-bus PCI. QPI is not a printer cable and it is not an Arduino analog API. Giving PCIe the socket-to-socket job, and QPI the graphics-card job, swaps the two links.",
    "explainZh": "多核圖上，QPI 係處理器之間，或者處理器同 I/O hub 之間嘅點對點連線，用嚟做一致性互連。PCIe 係取代舊式共用匯流排 PCI 嘅高速周邊互連。QPI 唔係印表機線，亦唔係 Arduino 類比 API。將 PCIe 講成接 CPU 插座、將 QPI 講成接顯示卡，就係將兩條線對調。"
  },
  {
    "id": "trap-raw-war-waw",
    "part": "pipeline",
    "source": "Checklist pipeline hazards RAW/WAR/WAW",
    "stem": "Instruction i writes r1; a later instruction j reads r1 before i’s write is visible. Which hazard is that?",
    "options": [
      {
        "id": "a",
        "text": "WAR (write-after-read): j writes a register that i still needs to read"
      },
      {
        "id": "b",
        "text": "WAW (write-after-write): both i and j only write r1 and neither reads it"
      },
      {
        "id": "c",
        "text": "RAW (read-after-write), also called a true dependence: j must wait for i’s write"
      },
      {
        "id": "d",
        "text": "A structural hazard only, because the branch predictor ran out of entries"
      }
    ],
    "answer": "c",
    "explainEn": "Instruction j reads r1 before instruction i’s write to r1 is visible. j needs i’s result, so this is a read-after-write hazard, RAW, also called a true dependence. WAR is the opposite order: a later write would overwrite a register an earlier instruction still has to read. WAW is two writes to the same register, with no read of the first result in between. A full branch-predictor table is a different hazard, not this dependence.",
    "explainZh": "指令 j 讀 r1 時，指令 i 寫入 r1 嘅結果仲未見到。j 要等 i 嘅結果，所以係讀後寫，RAW，亦叫真依賴。WAR 係相反次序：後面嘅寫會覆蓋前面條指令仲要讀嘅暫存器。WAW 係兩次寫同一個暫存器，中間冇人讀第一次嘅結果。分支預測器表滿咗係另一種危害，唔係呢種依賴。"
  },
  {
    "id": "trap-pipeline-order",
    "part": "pipeline",
    "source": "Pipeline six-stage figure",
    "stem": "Which order matches the six pipeline stages on the course flowchart, rather than the four-stage machine cycle?",
    "options": [
      {
        "id": "a",
        "text": "Fetch instruction, decode, calculate operands, fetch operands, execute, write result"
      },
      {
        "id": "b",
        "text": "Write the result, execute, fetch, decode, then boot the BIOS and refresh"
      },
      {
        "id": "c",
        "text": "Decode, store, fetch, map the cache, replace a line, then halt"
      },
      {
        "id": "d",
        "text": "Fetch and store only, leaving decode out of this six-stage pipe"
      }
    ],
    "answer": "a",
    "explainEn": "The six-stage order is fetch instruction, decode, calculate operands, fetch operands, execute, then write the result: FI, DI, CO, FO, EI, WO. Writing the result first, inserting a BIOS boot, or stopping after only Fetch and Store, does not match the figure. The four-stage machine cycle (Fetch, Decode, Execute, Store) is a different list and is not this pipeline.",
    "explainZh": "六級次序係取指、解碼、計運算元、取運算元、執行、寫結果：FI、DI、CO、FO、EI、WO。先寫結果、夾一個 BIOS 開機，或者只有 Fetch 同 Store，都唔係張圖。四步機器週期（Fetch、Decode、Execute、Store）係另一張清單，唔係呢條流水線。"
  },
  {
    "id": "trap-condition-codes",
    "part": "older",
    "source": "Older-paper flags / condition codes",
    "stem": "What are condition-code (flag) bits used for?",
    "options": [
      {
        "id": "a",
        "text": "They keep the operating-system image while power is off, the same job secondary storage does for programs and files, which treats status flags as non-volatile storage"
      },
      {
        "id": "b",
        "text": "They record outcomes of recent ALU operations (zero, sign, carry, overflow) so later branches or conditional instructions can test them"
      },
      {
        "id": "c",
        "text": "They replace the program counter during every fetch, so the PC no longer holds the next instruction’s address"
      },
      {
        "id": "d",
        "text": "They are the tag field of a direct-mapped cache address, compared on each reference to decide hit or miss, which mixes ALU flags with the tag of a cache line"
      }
    ],
    "answer": "b",
    "explainEn": "Condition codes, or flags, record the outcome of a recent ALU operation: zero, sign, carry, overflow. A later branch or conditional instruction tests those bits instead of re-testing the whole result. They do not store the operating system while power is off, they do not replace the program counter during fetch, and they are not the cache tag in a direct-mapped address.",
    "explainZh": "條件碼又叫旗標，記低最近一次 ALU 運算嘅結果：零、符號、進位、溢位。之後嘅分支或條件指令測試呢啲位，唔使再測一次成個結果。佢哋唔會喺斷電時儲住作業系統，唔會喺 Fetch 時代替程式計數器，亦唔係直接對映位址入面嘅 cache tag。"
  },
  {
    "id": "trap-paging-vs-fit",
    "part": "older",
    "source": "Older-paper paging vs contiguous fit",
    "stem": "How does paging differ from a single contiguous fit (first/best/worst fit) allocation?",
    "options": [
      {
        "id": "a",
        "text": "Paging splits a process into fixed-size pages that map to frames; contiguous fit places one whole block in a single hole chosen by a fit policy"
      },
      {
        "id": "b",
        "text": "Paging keeps one unbroken hole for the whole process, while fit policies are what split that process into equal pages rather than pages mapped onto frames"
      },
      {
        "id": "c",
        "text": "Paging and first, best and worst fit are three names for the same LRU cache-replacement rule with no page table involved"
      },
      {
        "id": "d",
        "text": "Paging is only a helper inside the Arduino Servo library, and fit policies are not a memory idea rather than in the memory manager"
      }
    ],
    "answer": "a",
    "explainEn": "Paging splits a process into fixed-size pages and maps each page to a frame through a page table. The offset inside the page is copied through. First fit, best fit and worst fit are a different idea: they place one whole block into a single hole in a variable partition. First fit takes the first hole that is large enough, best fit takes the smallest such hole, and worst fit takes the largest hole. Paging is not a cache-replacement policy and it is not a Servo library routine.",
    "explainZh": "分頁將行程拆成固定大小嘅 page，再用頁表將每個 page 對去一個 frame。頁內偏移會直接抄過去。First fit、best fit、worst fit 係另一件事：喺可變分割入面，將成個區塊放進一個空洞。First fit 攞第一個夠大嘅洞，best fit 攞夠大之中最細嗰個，worst fit 攞最大嘅洞。分頁唔係快取替換策略，亦唔係 Servo 程式庫嘅函數。"
  },
  {
    "id": "ardmc-blink",
    "part": "arduino-mc",
    "type": "mc",
    "source": "2425_2 Q12(b); 2526_1 B2(b); checklist delay",
    "stem": "This loop should blink an LED for half a second on and half a second off. Which reading of the sketch is right?",
    "options": [
      {
        "id": "a",
        "text": "delay(500) waits 500 ms, so the LED is on for half a second and then off for half a second."
      },
      {
        "id": "b",
        "text": "delay(500) waits 500 seconds, so each half of the blink lasts several minutes."
      },
      {
        "id": "c",
        "text": "delay(500) waits 500 µs, so the blink is far too fast to see as half a second."
      },
      {
        "id": "d",
        "text": "delay() itself drives the pin, so the digitalWrite lines do not change the LED."
      }
    ],
    "answer": "a",
    "explainEn": "digitalWrite(ledPin, HIGH) turns the LED on and digitalWrite(ledPin, LOW) turns it off. delay takes milliseconds, so delay(500) is 0.5 s, not 500 seconds and not 0.5 ms. The usual blink is HIGH, delay(500), LOW, delay(500). If the surrounding loop already ends with delay(500), one of those waits may already be present, but the unit is still milliseconds.",
    "explainZh": "digitalWrite(ledPin, HIGH) 點亮 LED，digitalWrite(ledPin, LOW) 熄滅。delay 嘅單位係毫秒，所以 delay(500) 係 0.5 秒，唔係 500 秒，亦唔係 0.5 毫秒。常見閃法係 HIGH、delay(500)、LOW、delay(500)。如果外面個 loop 結尾已經有 delay(500)，其中一次等待可能已經有，但單位仍然係毫秒。",
    "program": [
      "void loop() {",
      "  digitalWrite(ledPin, HIGH);",
      "  delay(500);",
      "  digitalWrite(ledPin, LOW);",
      "  delay(500);",
      "}"
    ]
  },
  {
    "id": "ardmc-while-stuck",
    "part": "arduino-mc",
    "type": "mc",
    "source": "2526_2 B2(c)",
    "stem": "The buzzer should stop when the soil is no longer critically dry. moistureValue was read once, before this loop. What happens?",
    "options": [
      {
        "id": "a",
        "text": "moistureValue is never assigned again, so a value above 800 keeps the buzzer looping."
      },
      {
        "id": "b",
        "text": "The while test reads A0 itself, so the loop ends as soon as the sensor voltage falls."
      },
      {
        "id": "c",
        "text": "delay(1000) refreshes the ADC, so moistureValue changes on every wait."
      },
      {
        "id": "d",
        "text": "A while loop on Arduino runs its body only once, so a missing read cannot stick."
      }
    ],
    "answer": "a",
    "explainEn": "The condition uses the variable, not the pin. Nothing in the body executes moistureValue = analogRead(moisturePin), so the number cannot fall through 800 and the loop never ends. delay does not sample the ADC. The fix is to read the sensor again on every pass, after the on/off delays.",
    "explainZh": "條件用緊個變數，唔係用緊隻腳。個 body 入面冇 moistureValue = analogRead(moisturePin)，個數唔會跌穿 800，迴圈就唔會完。delay 唔會幫你讀 ADC。修正係每次響完都再讀一次感測器。",
    "program": [
      "while (moistureValue > 800) {",
      "  digitalWrite(buzzerPin, HIGH);",
      "  delay(1000);",
      "  digitalWrite(buzzerPin, LOW);",
      "  delay(1000);",
      "}"
    ]
  },
  {
    "id": "ardmc-which-read",
    "part": "arduino-mc",
    "type": "mc",
    "source": "2526_2 B2(a)(b)",
    "stem": "The soil-moisture sensor is on A0 and the sketch must compare the reading with 600 and 800. Which line belongs in the blank?",
    "options": [
      {
        "id": "a",
        "text": "moistureValue = analogRead(moisturePin);"
      },
      {
        "id": "b",
        "text": "moistureValue = digitalRead(moisturePin);"
      },
      {
        "id": "c",
        "text": "moistureValue = analogWrite(moisturePin, 600);"
      },
      {
        "id": "d",
        "text": "pinMode(moisturePin, OUTPUT);"
      }
    ],
    "answer": "a",
    "explainEn": "analogRead(moisturePin) uses the 10-bit ADC and stores 0 to 1023 in moistureValue, which is what the later tests against 600 and 800 need. digitalRead can only return HIGH or LOW, so it cannot make those comparisons. analogWrite drives a PWM pin; it does not read the sensor. pinMode(..., OUTPUT) would drive the sensor pin instead of sampling it.",
    "explainZh": "analogRead(moisturePin) 用 10 位 ADC，將 0 到 1023 寫入 moistureValue，後面先可以同 600、800 比較。digitalRead 只可以回 HIGH 或 LOW，做唔到呢兩個門檻。analogWrite 係驅動 PWM，唔係讀感測器。pinMode(..., OUTPUT) 會驅動隻腳，而唔係采样。",
    "program": [
      "void loop() {",
      "  // read the sensor on A0 into moistureValue",
      "  _______________________________",
      "  if (moistureValue > 600) {",
      "    digitalWrite(pumpPin, HIGH);",
      "  }",
      "}"
    ]
  },
  {
    "id": "ardmc-servo-attach",
    "part": "arduino-mc",
    "type": "mc",
    "source": "2526_1 B2(a); 2425_2 Q12(a)",
    "stem": "myServo is the Servo object and the motor is on motorPin. write(90) has no effect until setup does which call?",
    "options": [
      {
        "id": "a",
        "text": "myServo.attach(motorPin) so the object drives the motor pin."
      },
      {
        "id": "b",
        "text": "myServo.attach(buttonPin) so the servo reads the button."
      },
      {
        "id": "c",
        "text": "pinMode(motorPin, INPUT) so the servo can listen for an angle."
      },
      {
        "id": "d",
        "text": "analogRead(motorPin) to load 90 degrees into the servo."
      }
    ],
    "answer": "a",
    "explainEn": "A Servo object must be attached to its pin in setup before write can move it. myServo.attach(motorPin) is that line. attach names the output pin, not the button. The angle goes to write, as in myServo.write(90) or myServo.write(0). pinMode INPUT and analogRead do not arm a servo.",
    "explainZh": "Servo 物件要喺 setup 先 attach 到隻腳，write 先會郁。就係 myServo.attach(motorPin)。attach 寫嘅係輸出腳，唔係按鈕。角度交俾 write，例如 myServo.write(90) 或 myServo.write(0)。pinMode INPUT 同 analogRead 都唔會啟動舵機。",
    "program": [
      "#include <Servo.h>",
      "Servo myServo;",
      "void setup() {",
      "  Serial.begin(9600);",
      "  pinMode(buttonPin, INPUT);",
      "  // the servo on motorPin is not armed yet",
      "}",
      "void loop() {",
      "  myServo.write(90);",
      "}"
    ]
  },
  {
    "id": "ardmc-pwm-range",
    "part": "arduino-mc",
    "type": "mc",
    "source": "2021_2 Q5(c)(d); 2324_1 Q1(a)",
    "stem": "A potentiometer on A0 should dim an LED on PWM pin 9. Why is this sketch not the right conversion?",
    "options": [
      {
        "id": "a",
        "text": "analogRead returns 0–1023, but analogWrite on pin 9 only accepts a duty of 0–255."
      },
      {
        "id": "b",
        "text": "analogRead returns 0–255, but analogWrite on pin 9 expects the full 0–1023 ADC count."
      },
      {
        "id": "c",
        "text": "Pin 9 is not a PWM pin, so analogWrite must be aimed at A0 instead."
      },
      {
        "id": "d",
        "text": "analogWrite expects volts, so the call should pass 5 rather than the ADC count."
      }
    ],
    "answer": "a",
    "explainEn": "The ADC count is 0 to 1023 and the PWM duty is 0 to 255, so the sketch must scale the value before analogWrite. The call is map(value, 0, 1023, 0, 255), then analogWrite(9, duty). Pin 9 is a PWM pin. The full PWM set on the Uno is 3, 5, 6, 9, 10 and 11. Passing 1023 straight into analogWrite skips that conversion.",
    "explainZh": "ADC 讀數係 0 到 1023，PWM 佔空比係 0 到 255，所以要先縮放先至 analogWrite。寫法係 map(value, 0, 1023, 0, 255)，再 analogWrite(9, duty)。9 號腳係 PWM 腳。Uno 嘅 PWM 腳係 3、5、6、9、10、11。將 1023 直接交俾 analogWrite 就跳過咗換算。",
    "program": [
      "int value = analogRead(A0);",
      "analogWrite(9, value);"
    ]
  },
  {
    "id": "ardmc-pump-if",
    "part": "arduino-mc",
    "type": "mc",
    "source": "2526_2 B2(a)",
    "stem": "The pump on pumpPin should be HIGH only when moistureValue is above 600, and LOW otherwise. Which fragment does that?",
    "options": [
      {
        "id": "a",
        "text": "if (moistureValue > 600) digitalWrite(pumpPin, HIGH); else digitalWrite(pumpPin, LOW);"
      },
      {
        "id": "b",
        "text": "if (moistureValue > 600) digitalWrite(pumpPin, LOW); else digitalWrite(pumpPin, HIGH);"
      },
      {
        "id": "c",
        "text": "if (moistureValue < 600) digitalWrite(pumpPin, HIGH); else digitalWrite(pumpPin, LOW);"
      },
      {
        "id": "d",
        "text": "if (moisturePin > 600) digitalWrite(pumpPin, HIGH); else digitalWrite(pumpPin, LOW);"
      }
    ],
    "answer": "a",
    "explainEn": "The test is on the reading stored in moistureValue, and dry soil in this sketch is a count above 600, which turns the pump on. The else branch must drive the pump LOW when the soil is wet enough. Comparing moisturePin tests the pin number, not the sensor. Reversing HIGH and LOW, or reversing the comparison, waters the plant when it is already wet.",
    "explainZh": "要比較嘅係讀數 moistureValue。呢份程式將乾土定義為讀數大過 600，泵先拉 HIGH。否則要將泵拉 LOW。比較 moisturePin 係喺度比腳號，唔係比感測器。HIGH／LOW 對調，或者大於小於對調，就會喺土已經濕時先抽水。"
  },
  {
    "id": "ardmc-pinmode",
    "part": "arduino-mc",
    "type": "mc",
    "source": "2526_2 B2(a); checklist pinMode",
    "stem": "The LED on ledPin should be driven HIGH in loop. What is wrong in this setup?",
    "options": [
      {
        "id": "a",
        "text": "The LED pin is an output. pinMode(ledPin, INPUT) does not set it up to drive the LED."
      },
      {
        "id": "b",
        "text": "The LED pin needs pinMode(ledPin, ANALOG) before digitalWrite can raise it."
      },
      {
        "id": "c",
        "text": "pinMode is illegal in setup and has to be called at the top of loop."
      },
      {
        "id": "d",
        "text": "INPUT is the right mode for an LED, and digitalWrite is only legal on inputs."
      }
    ],
    "answer": "a",
    "explainEn": "A pin that digitalWrite will drive must be an output: pinMode(ledPin, OUTPUT) in setup. INPUT configures the pin to read a switch or sensor, so the later digitalWrite(ledPin, HIGH) is not a proper drive of the LED. There is no pinMode mode called ANALOG; analog pins are read with analogRead, and PWM pins are driven with analogWrite after the pin can be an output.",
    "explainZh": "digitalWrite 要驅動嘅腳，必須係輸出：喺 setup 寫 pinMode(ledPin, OUTPUT)。INPUT 係用嚟讀開關或感測器，後面 digitalWrite(ledPin, HIGH) 就唔算好好咁驅動 LED。pinMode 冇一個叫 ANALOG 嘅模式；類比腳用 analogRead 讀，PWM 腳用 analogWrite 驅動，而且隻腳要可以做輸出。",
    "program": [
      "void setup() {",
      "  pinMode(ledPin, INPUT);",
      "}",
      "void loop() {",
      "  digitalWrite(ledPin, HIGH);",
      "}"
    ]
  },
  {
    "id": "ardmc-ss-level",
    "part": "arduino-mc",
    "type": "mc",
    "source": "2021_1 Q5(a); 2324_1 Q6(a)",
    "stem": "SS is active-low slave select. The master is about to shift one SPI transfer. What is wrong with this start and end?",
    "options": [
      {
        "id": "a",
        "text": "Start the transfer by driving SS LOW, and end it by driving SS HIGH."
      },
      {
        "id": "b",
        "text": "Start and end with SS HIGH, because slave select is active-high."
      },
      {
        "id": "c",
        "text": "Leave SS LOW for the whole sketch, including while no byte is shifting."
      },
      {
        "id": "d",
        "text": "Never write SS from the master; the slave drives SS to start SCK."
      }
    ],
    "answer": "a",
    "explainEn": "Active-low SS means the slave is selected when the pin is 0. The master drives SS low, generates SCK, and shifts MOSI and MISO together, MSB first. It then drives SS high to end the transfer. Starting at HIGH and ending at LOW is the polarity reversed. The slave does not drive SCK or SS. Uno pins for this bus are SCK 13, MOSI 11, MISO 12 and SS 10.",
    "explainZh": "低電平有效嘅 SS 即係隻腳係 0 先選中 slave。Master 先將 SS 拉低，再出 SCK，MOSI 同 MISO 一齊移位，MSB 先行，最後將 SS 拉高結束。一開始就 HIGH、結束先 LOW，係極性反咗。Slave 唔會驅動 SCK 或 SS。Uno 呢條匯流排嘅腳係 SCK 13、MOSI 11、MISO 12、SS 10。",
    "program": [
      "digitalWrite(SS, HIGH); // intended start",
      "// shift the bytes on SCK",
      "digitalWrite(SS, LOW);  // intended end"
    ]
  },
  {
    "id": "fill-moisture",
    "part": "arduino-fill",
    "type": "fill",
    "source": "2526_2 B2(a)",
    "stem": "Complete the sketch. The moisture sensor is on A0. If the reading is above 600, turn the pump on and blink the LED with 500 ms on and 500 ms off. Otherwise turn both off.",
    "lines": [
      "int moisturePin = A0;",
      "int pumpPin = 8;",
      "int ledPin = 13;",
      "int moistureValue;",
      "",
      "void setup() {",
      "  pinMode(pumpPin, OUTPUT);",
      "  pinMode(ledPin, OUTPUT);",
      "}",
      "",
      "void loop() {",
      {
        "b": "read"
      },
      "  if (moistureValue > 600) {",
      "    digitalWrite(pumpPin, HIGH);",
      "    digitalWrite(ledPin, HIGH);",
      {
        "b": "on"
      },
      "    digitalWrite(ledPin, LOW);",
      {
        "b": "off"
      },
      "  } else {",
      "    digitalWrite(pumpPin, LOW);",
      "    digitalWrite(ledPin, LOW);",
      "  }",
      "}"
    ],
    "blanks": [
      {
        "id": "read",
        "answer": "moistureValue = analogRead(moisturePin);",
        "choices": [
          "moistureValue = analogRead(moisturePin);",
          "moistureValue = digitalRead(moisturePin);",
          "moisturePin = analogRead(moistureValue);",
          "analogWrite(moisturePin, moistureValue);"
        ]
      },
      {
        "id": "on",
        "answer": "delay(500);",
        "choices": [
          "delay(500);",
          "delay(0.5);",
          "delay(5000);",
          "delay(50);"
        ]
      },
      {
        "id": "off",
        "answer": "delay(500);",
        "choices": [
          "delay(500);",
          "delay(0.5);",
          "delay(5000);",
          "delay(50);"
        ]
      }
    ],
    "explainEn": "Blank 1 must store an ADC reading: moistureValue = analogRead(moisturePin). digitalRead cannot be compared with 600. The two delays are delay(500) because delay’s unit is milliseconds, so 500 is half a second between ON and OFF. delay(0.5) would wait less than a millisecond. The else branch forces both the pump and the LED LOW when the soil is not dry.",
    "explainZh": "第一空要儲低 ADC 讀數：moistureValue = analogRead(moisturePin)。digitalRead 唔可以同 600 比較。兩個等待都係 delay(500)，因為 delay 嘅單位係毫秒，500 即係開關之間半秒。delay(0.5) 連一毫秒都未到。土唔乾時，else 要將泵同 LED 都拉 LOW。"
  },
  {
    "id": "fill-while",
    "part": "arduino-fill",
    "type": "fill",
    "source": "2526_2 B2(c)",
    "stem": "The buzzer on pin 7 should pulse while the soil reading stays above 800, and the loop must be able to end. Fill the two missing lines.",
    "lines": [
      "int moisturePin = A0;",
      "int buzzerPin = 7;",
      "int moistureValue;",
      "",
      "void setup() {",
      "  pinMode(buzzerPin, OUTPUT);",
      "}",
      "",
      "void loop() {",
      "  moistureValue = analogRead(moisturePin);",
      "  while (moistureValue > 800) {",
      "    digitalWrite(buzzerPin, HIGH);",
      "    delay(1000);",
      "    digitalWrite(buzzerPin, LOW);",
      "    delay(1000);",
      {
        "b": "reread"
      },
      "  }",
      "}"
    ],
    "blanks": [
      {
        "id": "reread",
        "answer": "moistureValue = analogRead(moisturePin);",
        "choices": [
          "moistureValue = analogRead(moisturePin);",
          "moisturePin = analogRead(moistureValue);",
          "moistureValue = digitalRead(moisturePin);",
          "digitalWrite(moisturePin, LOW);"
        ]
      }
    ],
    "explainEn": "The while test does not read the pin. It reads the variable. The last line inside the loop has to be moistureValue = analogRead(moisturePin), or the value stays above 800 forever. digitalRead cannot be compared with 800. The on and off times are delay(1000), one second each, which matches the critical-dry alert in the paper.",
    "explainZh": "while 唔會自己讀隻腳，佢只係睇個變數。迴圈最後一行必須係 moistureValue = analogRead(moisturePin)，否則個數永遠大過 800。digitalRead 唔可以同 800 比較。開關時間係 delay(1000)，各一秒，同試卷嗰個嚴重乾旱警報一致。"
  },
  {
    "id": "fill-servo",
    "part": "arduino-fill",
    "type": "fill",
    "source": "2526_1 B2(a); 2425_2 Q12(a)",
    "stem": "A digital button on pin 2 should extend the servo on pin 9 to 90 degrees when pressed, and return it to 0 otherwise. Fill the three lines.",
    "lines": [
      "#include <Servo.h>",
      "Servo myServo;",
      "int buttonPin = 2;",
      "int motorPin = 9;",
      "int buttonState;",
      "",
      "void setup() {",
      {
        "b": "attach"
      },
      "  pinMode(buttonPin, INPUT);",
      "}",
      "",
      "void loop() {",
      {
        "b": "read"
      },
      "  if (buttonState > 0) {",
      {
        "b": "angle"
      },
      "  } else {",
      "    myServo.write(0);",
      "  }",
      "}"
    ],
    "blanks": [
      {
        "id": "attach",
        "answer": "myServo.attach(motorPin);",
        "choices": [
          "myServo.attach(motorPin);",
          "myServo.attach(buttonPin);",
          "myServo.write(motorPin);",
          "pinMode(motorPin, INPUT);"
        ]
      },
      {
        "id": "read",
        "answer": "buttonState = digitalRead(buttonPin);",
        "choices": [
          "buttonState = digitalRead(buttonPin);",
          "buttonState = analogRead(buttonPin);",
          "buttonState = digitalRead(motorPin);",
          "buttonPin = digitalRead(buttonState);"
        ]
      },
      {
        "id": "angle",
        "answer": "myServo.write(90);",
        "choices": [
          "myServo.write(90);",
          "myServo.write(1023);",
          "myServo.read(90);",
          "analogWrite(motorPin, 90);"
        ]
      }
    ],
    "explainEn": "setup needs myServo.attach(motorPin) before any write. The button is digital, so buttonState = digitalRead(buttonPin). HIGH is greater than 0, which matches the paper’s “value greater than 0” test. Pressed means myServo.write(90); released means myServo.write(0), which is already in the else. write takes degrees, not an ADC count of 1023.",
    "explainZh": "setup 要先 myServo.attach(motorPin)，之後 write 先有效。按鈕係數碼輸入，所以 buttonState = digitalRead(buttonPin)。HIGH 大過 0，同試卷「值大過 0」嘅測試一致。撳住就 myServo.write(90)；放開會行 else 入面已有嘅 myServo.write(0)。write 收角度，唔係 1023 嘅 ADC 讀數。"
  },
  {
    "id": "fill-button-blink",
    "part": "arduino-fill",
    "type": "fill",
    "source": "2425_2 Q12(b)",
    "stem": "While the button on pin 2 is pressed, blink the LED on pin 13 with 500 ms on and 500 ms off. When it is released, force the LED off. Fill the three lines.",
    "lines": [
      "int buttonPin = 2;",
      "int ledPin = 13;",
      "int buttonState;",
      "",
      "void setup() {",
      "  pinMode(buttonPin, INPUT);",
      "  pinMode(ledPin, OUTPUT);",
      "}",
      "",
      "void loop() {",
      {
        "b": "read"
      },
      "  if (buttonState == HIGH) {",
      "    digitalWrite(ledPin, HIGH);",
      {
        "b": "d1"
      },
      "    digitalWrite(ledPin, LOW);",
      {
        "b": "d2"
      },
      "  } else {",
      "    digitalWrite(ledPin, LOW);",
      "  }",
      "}"
    ],
    "blanks": [
      {
        "id": "read",
        "answer": "buttonState = digitalRead(buttonPin);",
        "choices": [
          "buttonState = digitalRead(buttonPin);",
          "buttonState = analogRead(buttonPin);",
          "buttonState = digitalWrite(buttonPin, HIGH);",
          "ledPin = digitalRead(buttonState);"
        ]
      },
      {
        "id": "d1",
        "answer": "delay(500);",
        "choices": [
          "delay(500);",
          "delay(0.5);",
          "delay(5000);",
          "delay(5);"
        ]
      },
      {
        "id": "d2",
        "answer": "delay(500);",
        "choices": [
          "delay(500);",
          "delay(0.5);",
          "delay(5000);",
          "delay(5);"
        ]
      }
    ],
    "explainEn": "The button is a digital input, so the line is buttonState = digitalRead(buttonPin). HIGH means pressed. Each half of the blink is delay(500), and delay’s unit is milliseconds, so that is 0.5 s. The else drives the LED LOW so it does not stay lit after the button is released.",
    "explainZh": "按鈕係數碼輸入，所以係 buttonState = digitalRead(buttonPin)。HIGH 代表撳住。閃燈每一半都係 delay(500)，單位係毫秒，即 0.5 秒。else 要將 LED 拉 LOW，放手之後先唔會一直亮。"
  },
  {
    "id": "fill-pwm",
    "part": "arduino-fill",
    "type": "fill",
    "source": "2021_2 Q5(c)(d); 2324_1 Q1(a)",
    "stem": "A potentiometer on A0 should dim an LED on PWM pin 9. Fill the read, the conversion, and the write.",
    "lines": [
      "int potPin = A0;",
      "int ledPin = 9;",
      "int value;",
      "int duty;",
      "",
      "void setup() {",
      "  pinMode(ledPin, OUTPUT);",
      "}",
      "",
      "void loop() {",
      {
        "b": "read"
      },
      {
        "b": "map"
      },
      {
        "b": "write"
      },
      "}"
    ],
    "blanks": [
      {
        "id": "read",
        "answer": "value = analogRead(potPin);",
        "choices": [
          "value = analogRead(potPin);",
          "value = digitalRead(potPin);",
          "value = analogWrite(potPin, 255);",
          "potPin = analogRead(value);"
        ]
      },
      {
        "id": "map",
        "answer": "duty = map(value, 0, 1023, 0, 255);",
        "choices": [
          "duty = map(value, 0, 1023, 0, 255);",
          "duty = map(value, 0, 255, 0, 1023);",
          "duty = map(value, 0, 1023, 0, 180);",
          "duty = map(value, 0, 5, 0, 255);"
        ]
      },
      {
        "id": "write",
        "answer": "analogWrite(ledPin, duty);",
        "choices": [
          "analogWrite(ledPin, duty);",
          "analogWrite(potPin, duty);",
          "digitalWrite(ledPin, duty);",
          "analogRead(ledPin, duty);"
        ]
      }
    ],
    "explainEn": "analogRead(potPin) returns 0 to 1023. PWM duty is 0 to 255, so the middle line is duty = map(value, 0, 1023, 0, 255). Then analogWrite(ledPin, duty) on pin 9, which is one of the Uno PWM pins 3, 5, 6, 9, 10 and 11. Mapping the other way, into 0–1023 or into a servo angle, or writing the duty back onto A0, does not dim this LED.",
    "explainZh": "analogRead(potPin) 回傳 0 到 1023。PWM 佔空比係 0 到 255，所以中間一行係 duty = map(value, 0, 1023, 0, 255)。然後 analogWrite(ledPin, duty)，9 號腳係 Uno PWM 腳 3、5、6、9、10、11 其中一隻。相反方向 map 去 0–1023、map 去舵機角度，或者將佔空比寫返 A0，都唔會調呢盞 LED。"
  },
  {
    "id": "fill-setup",
    "part": "arduino-fill",
    "type": "fill",
    "source": "2526_2 B2(a); checklist Serial.begin",
    "stem": "setup should make the pump and the LED outputs, and start the serial port at 9600 baud for the debug prints in loop. Fill the three lines.",
    "lines": [
      "int pumpPin = 8;",
      "int ledPin = 13;",
      "",
      "void setup() {",
      {
        "b": "pump"
      },
      {
        "b": "led"
      },
      {
        "b": "serial"
      },
      "}"
    ],
    "blanks": [
      {
        "id": "pump",
        "answer": "pinMode(pumpPin, OUTPUT);",
        "choices": [
          "pinMode(pumpPin, OUTPUT);",
          "pinMode(pumpPin, INPUT);",
          "digitalRead(pumpPin, OUTPUT);",
          "analogWrite(pumpPin, OUTPUT);"
        ]
      },
      {
        "id": "led",
        "answer": "pinMode(ledPin, OUTPUT);",
        "choices": [
          "pinMode(ledPin, OUTPUT);",
          "pinMode(ledPin, INPUT);",
          "pinMode(ledPin, ANALOG);",
          "digitalRead(ledPin, OUTPUT);"
        ]
      },
      {
        "id": "serial",
        "answer": "Serial.begin(9600);",
        "choices": [
          "Serial.begin(9600);",
          "Serial.begin(1023);",
          "Serial.read(9600);",
          "Serial.write(9600);"
        ]
      }
    ],
    "explainEn": "Both pins are driven later with digitalWrite, so both need pinMode(..., OUTPUT). INPUT would configure them as sensors. Serial.begin(9600) belongs in setup, once, so the later Serial.print calls have a port. 9600 is the baud rate used in these sketches, not an ADC count.",
    "explainZh": "兩隻腳後面都會 digitalWrite，所以都要 pinMode(..., OUTPUT)。寫 INPUT 就會變成讀感測器。Serial.begin(9600) 放喺 setup，做一次，後面嘅 Serial.print 先有埠。9600 係呢啲程式用嘅波特率，唔係 ADC 讀數。"
  },
  {
    "id": "order-bios",
    "part": "flows",
    "type": "order",
    "source": "NonCalc §3.4 BIOS startup; Midterm_test_Q_S3_2023 Q1(a)",
    "stem": "Tap the BIOS startup steps in the order the notes recite, from power-on until the OS is in control.",
    "steps": [
      "The CPU fetches BIOS instructions into RAM",
      "The BIOS starts the monitor and keyboard and checks the computer",
      "The BIOS starts the boot sequence and looks for the operating system",
      "The BIOS loads the operating system from the disk into RAM",
      "The BIOS transfers control to the operating system"
    ],
    "explainEn": "This is the five-step BIOS sequence. Firmware runs first because RAM is empty. The hardware check (the lecture’s “computer”, with looking for RAM as the example) comes before the search for the OS. The OS image is loaded from secondary storage into RAM, and only then does the BIOS hand over control. After that the BIOS does very little.",
    "explainZh": "呢個係 BIOS 五步。RAM 係空，所以先跑韌體。硬件檢查（講義講「部電腦」，搵 RAM 只係例子）喺搵 OS 之前。OS 映像由二級儲存載入 RAM，BIOS 先交控制權。之後 BIOS 幾乎唔再做事。"
  },
  {
    "id": "order-keyboard",
    "part": "flows",
    "type": "order",
    "source": "NonCalc §3.10 keyboard to display; 2223_2 Q1(a)",
    "stem": "Tap the keyboard-to-display path in order, from the keypress until the letter is on the screen.",
    "steps": [
      "The user presses a key and an electrical signal is produced",
      "The keyboard chip emits a scan code, not the finished letter",
      "The scan code is sent to an I/O module over USB or Bluetooth",
      "The operating system is told, usually by an interrupt",
      "The operating system creates an event for the active application",
      "The operating system converts the scan code to Unicode",
      "The application builds a glyph from the character",
      "The CPU sends that image to the GPU and the screen shows it"
    ],
    "explainEn": "Recite the eight stages in this order. The keyboard never emits the letter “A” directly. The scan code is the early bit pattern; Unicode and the glyph come later, after the OS. Do not put the GPU before the I/O module, and do not skip the interrupt.",
    "explainZh": "八步就係呢個次序。鍵盤唔會直接出字母「A」。掃描碼係早段嘅位元圖案；Unicode 同字形要等 OS 之後先有。唔好將 GPU 放在 I/O 模組前面，亦唔好跳過中斷。"
  },
  {
    "id": "order-irq",
    "part": "flows",
    "type": "order",
    "source": "Checklist interrupt handling; 2122_2 Q2",
    "stem": "Tap the interrupt-handling steps in order, starting once the current instruction has finished.",
    "steps": [
      "Finish the instruction that is already in progress",
      "Notice that an interrupt is pending and interrupts are enabled",
      "Save the PC and the PSW",
      "Load the ISR address into the PC",
      "Run the interrupt service routine",
      "Restore the saved state and continue the interrupted program"
    ],
    "explainEn": "The processor does not abandon an instruction halfway. At the checkpoint after it, a pending enabled interrupt saves PC and PSW, points the PC at the ISR, runs that routine, then restores state. Devices are much slower than the CPU, which is why this is done instead of busy-waiting for every device.",
    "explainZh": "處理器唔會執行到一半就掉低條指令。做完之後，如果中斷開住又有待處理，就儲低 PC 同 PSW，將 PC 指去 ISR，跑完再還原狀態。裝置遠慢過 CPU，所以先用呢個做法，而唔係每個裝置都忙等。"
  },
  {
    "id": "order-spi",
    "part": "flows",
    "type": "order",
    "source": "2021_1 Q5(a)",
    "stem": "Tap the SPI transfer in order. SS is active-low, and the master owns the clock.",
    "steps": [
      "The master drives active-low SS low to select the slave",
      "The master generates the clock on SCK",
      "Bits shift on MOSI and MISO together, MSB first",
      "The master drives SS high to end the transfer"
    ],
    "explainEn": "SPI is full duplex and master-clocked. Select is active-low, so the transfer starts at SS = 0 and ends when SS returns high. MOSI and MISO move on the same clocks, MSB first. On the Uno the pins are SCK 13, MOSI 11, MISO 12 and SS 10. The slave does not generate SCK.",
    "explainZh": "SPI 係全雙工，時鐘由 master 出。片選低電平有效，所以 SS = 0 先開始，SS 拉返高就結束。MOSI 同 MISO 同一組時鐘移位，MSB 先行。Uno 嘅腳係 SCK 13、MOSI 11、MISO 12、SS 10。Slave 唔會出 SCK。"
  },
  {
    "id": "order-twopass",
    "part": "flows",
    "type": "order",
    "source": "2021_2 Q4(b); NonCalc one-pass vs two-pass",
    "stem": "Tap the two-pass assembler steps in order. Pass 1 builds the symbol table. Pass 2 emits the object code.",
    "steps": [
      "Set the location counter to 0",
      "Walk the source and record each label with the location counter",
      "Translate each mnemonic into its opcode",
      "Fill in the format, the operands and the immediates",
      "Resolve label addresses from the symbol table",
      "Set the control bits in the object code"
    ],
    "explainEn": "Pass 1 does not emit the final binary. It gives every label an address. Pass 2 can then fill forward references, which is why two-pass handles them better than one-pass. One-pass is generally faster because it does not do this second full scan. The steps above follow the 2021/22 description: location counter, symbol table, then opcode, operands, labels and control bits.",
    "explainZh": "第一遍唔出最終二進制。佢先畀每個標籤一個位址。第二遍先填到向前引用，所以兩遍處理向前引用好過一遍。一遍通常快啲，因為冇第二次全檔掃描。上面嘅次序跟 2021/22 嘅講法：位置計數器、符號表，然後操作碼、運算元、標籤同控制位。"
  },
  {
    "id": "order-bus",
    "part": "flows",
    "type": "order",
    "source": "NonCalc §3.2 memory read",
    "stem": "Tap the four steps of a one-word read from memory, in the order the buses are used.",
    "steps": [
      "Place the address on the address bus",
      "Assert Read on the control bus",
      "Memory returns the word on the data bus",
      "The CPU latches the word into a register"
    ],
    "explainEn": "Address, then Read, then the data word, then the latch into the IR or the AC. The control bus does not carry the address, and the data does not move before the location is known. The five-step fetch is this transport wrapped around the PC, MAR, MBR and IR.",
    "explainZh": "先位址，再 Read，再資料字，再鎖入 IR 或 AC。控制匯流排唔載位址，未知道位置之前資料亦唔會郁。五步取指就係呢次傳送，再包埋 PC、MAR、MBR 同 IR。"
  },
  {
    "id": "order-cycle",
    "part": "flows",
    "type": "order",
    "source": "NonCalc machine cycle",
    "stem": "Tap the machine-cycle stages in the order you recite for an instruction.",
    "steps": [
      "Fetch the instruction from memory",
      "Decode the instruction in the instruction register",
      "Execute the operation",
      "Store the result when the instruction needs a write"
    ],
    "explainEn": "The recited cycle is Fetch, Decode, Execute, Store. Fetch copies Mem[PC] into the IR and increments the PC. Decode examines the IR and does not bump the PC again. Execute does the work, and an arithmetic result lands in the accumulator. Store writes back only if the instruction needs a memory write.",
    "explainZh": "要背嘅週期係 Fetch、Decode、Execute、Store。Fetch 將 Mem[PC] 抄入 IR 並將 PC 加 1。Decode 睇 IR，唔會再加 PC。Execute 做實際操作，算術結果落入累加器。Store 只有指令需要寫記憶體先會寫返。"
  },
  {
    "id": "order-fetch5",
    "part": "flows",
    "type": "order",
    "source": "2223_1_LA Q3(a); 2021_1 Q1(b)",
    "stem": "Tap the five-step fetch from the older papers, in order.",
    "steps": [
      "The processor starts the fetch",
      "The PC address goes into the MAR and onto the address bus",
      "Read is asserted, the word returns into the MBR, and the PC increments",
      "The instruction is copied from the MBR into the IR",
      "The control unit decodes the IR and produces the control signals"
    ],
    "explainEn": "Step 3 is the one students mis-place: the memory read and PC ← PC + 1 happen together, before the IR is loaded in step 4. Step 5 is the decode that produces control signals. This five-step list is the older-paper fetch, not the four-stage Fetch/Decode/Execute/Store recital.",
    "explainZh": "學生最易放錯係第 3 步：記憶體讀取同 PC ← PC + 1 一齊發生，第 4 步先將指令載入 IR。第 5 步先係解碼並產生控制訊號。呢五步係舊卷嘅取指，唔係四步 Fetch／Decode／Execute／Store 口訣。"
  },
  {
    "id": "order-pipe",
    "part": "flows",
    "type": "order",
    "source": "Pipeline six-stage figure; 1920 papers",
    "stem": "Tap the six pipeline stages in the order shown on the course flowchart.",
    "steps": [
      "Fetch instruction (FI)",
      "Decode instruction (DI)",
      "Calculate operand addresses (CO)",
      "Fetch operands (FO)",
      "Execute instruction (EI)",
      "Write the result (WO)"
    ],
    "explainEn": "FI, DI, CO, FO, EI, WO. Calculate-operands comes before fetch-operands. This is not the machine cycle, so do not insert Store in place of write-result or move Write to the front. On that chart, an unconditional branch that answers Yes skips the operand and execute stages the diamond points at.",
    "explainZh": "次序係 FI、DI、CO、FO、EI、WO。計運算元位址喺取運算元之前。呢條唔係機器週期，所以唔好用 Store 代替寫結果，亦唔好將寫結果放到最前。圖上無條件分支答 Yes 時，會跳過鑽石指住嘅運算元同執行級。"
  },
  {
    "id": "order-program",
    "part": "flows",
    "type": "order",
    "source": "NonCalc PP-C2; Midterm_test_2023_a Q3(a)",
    "stem": "A program is about to run. Tap the steps in order, starting from secondary storage.",
    "steps": [
      "Instruction bytes are copied from storage into RAM",
      "The CPU starts at the first instruction",
      "The CPU fetches that instruction",
      "The CPU decodes and executes it",
      "The PC selects the next instruction and the cycle repeats"
    ],
    "explainEn": "Nothing in the user program runs straight from the disk. The bytes are copied into RAM first. The CPU then loops: fetch, decode and execute, and the PC keeps the place of the next instruction. The BIOS sequence is a different list; it has already handed over by the time this loop is the user program.",
    "explainZh": "用戶程式唔會直接喺磁碟上跑。位元組要先抄入 RAM。CPU 然後循環：取指、解碼同執行，PC 記住下一條嘅位置。BIOS 次序係另一張清單；輪到用戶程式呢個迴圈時，BIOS 已經交咗棒。"
  },
  {
    "id": "order-states",
    "part": "flows",
    "type": "order",
    "source": "2223_1 Q2(a)",
    "stem": "Tap the detailed instruction-cycle states in order, from the instruction address through the operand store.",
    "steps": [
      "Instruction address calculation",
      "Instruction fetch",
      "Instruction operation decoding",
      "Operand address calculation",
      "Operand fetch",
      "Data operation",
      "Operand store"
    ],
    "explainEn": "The state names are iac, if, iod, oac, of, do, os. The first three are the instruction side: where it is, fetch it, decode it. The next four are the operand side, and a multi-operand instruction can loop on those operand states. The four action types during execute are processor-memory, processor-I/O, data processing, and control.",
    "explainZh": "狀態名係 iac、if、iod、oac、of、do、os。頭三個係指令側：計位址、取指、解碼。後四個係運算元側，多個運算元可以喺呢幾態循環。執行期間嘅四類動作係處理器—記憶體、處理器—I/O、資料處理，同控制。"
  },
  {
    "id": "order-design",
    "part": "flows",
    "type": "order",
    "source": "2324_1 Q2(a)",
    "stem": "Tap the five-step embedded design plan from the DC-fan paper, in the paper’s order.",
    "steps": [
      "System requirements",
      "Input and output functions",
      "Power requirement and specifications",
      "Functions",
      "Processing"
    ],
    "explainEn": "The paper’s headings are requirements, then the input/output functions, then power and the specifications, then functions, then processing. Processing is how the program uses those inputs and outputs. It is not the BIOS boot list and it is not Fetch, Decode, Execute, Store.",
    "explainZh": "試卷嘅標題係：需求、輸入輸出功能、電源同規格、功能、處理。處理一步先係程式點用呢啲輸入同輸出。呢個唔係 BIOS 開機清單，亦唔係 Fetch、Decode、Execute、Store。"
  },
  {
    "id": "match-cache-suited",
    "part": "match",
    "type": "match",
    "source": "2526_2 C2(b) Table 6; 2425_2 Q13(b)",
    "stem": "Match each workload to the replacement policy the notes say is best suited. One bank term is not used.",
    "bank": [
      "LRU",
      "FIFO",
      "LFU",
      "Random"
    ],
    "reuse": false,
    "rows": [
      {
        "id": "game",
        "prompt": "Gaming console: recent textures and loop variables are reused over a short time",
        "answer": "LRU"
      },
      {
        "id": "db",
        "prompt": "Database server: the same records are queried far more often than the rest",
        "answer": "LFU"
      },
      {
        "id": "tiny",
        "prompt": "A simple controller: the logic must be cheap, and the access pattern is not very predictable",
        "answer": "FIFO"
      }
    ],
    "explainEn": "LRU fits strong temporal locality, which is the gaming-console case (textures, loop variables). LFU fits a stable long-term pattern where a few items are touched far more often, which is the frequently queried database. FIFO fits when the implementation must stay simple and the pattern is not highly predictable. Random is a lecture name, but it is not the best-suited answer for any of these three rows.",
    "explainZh": "LRU 適合時間局部性強嘅工作，即遊戲機（材質、迴圈變數）。LFU 適合長期都係少數項目特別常用，即係經常被查詢嘅資料庫。FIFO 適合線路要平、存取模式又唔係好可預測嘅時候。Random 係講義有提嘅名，但呢三行都唔係佢。"
  },
  {
    "id": "match-cache-rule",
    "part": "match",
    "type": "match",
    "source": "2526_2 C2(b) Table 6",
    "stem": "Match each replacement rule to the policy that uses it. One bank term is not used.",
    "bank": [
      "LRU",
      "FIFO",
      "LFU",
      "Random"
    ],
    "reuse": false,
    "rows": [
      {
        "id": "lru",
        "prompt": "Remove the block that has not been accessed for the longest time",
        "answer": "LRU"
      },
      {
        "id": "fifo",
        "prompt": "Remove the block that has been in the cache the longest, even if it was just used",
        "answer": "FIFO"
      },
      {
        "id": "lfu",
        "prompt": "Remove the block that has been accessed the fewest times overall",
        "answer": "LFU"
      }
    ],
    "explainEn": "The rule column in the table is: LRU removes the line unused for the longest time; FIFO removes the oldest resident regardless of later hits; LFU removes the least frequently used line. Random does not match any of these three wordings. Replacement itself is only required when the set is full and a miss needs a victim.",
    "explainZh": "表入面嘅規則係：LRU 踢最耐冇用過嘅行；FIFO 踢留得最耐嘅行，唔理之後有冇再用；LFU 踢用得最少次嘅行。Random 對唔上呢三句。替換本身只係喺組已滿、未命中要搵受害者時先需要。"
  },
  {
    "id": "match-io-how",
    "part": "match",
    "type": "match",
    "source": "2526_2 C3(a) Table 9",
    "stem": "Match each description to the I/O technique. One bank term is not used.",
    "bank": [
      "Programmed I/O",
      "Interrupt-driven I/O",
      "DMA",
      "DCA"
    ],
    "reuse": false,
    "rows": [
      {
        "id": "poll",
        "prompt": "The CPU issues the command and keeps checking status until the transfer finishes",
        "answer": "Programmed I/O"
      },
      {
        "id": "irq",
        "prompt": "The CPU does other work, and the device interrupts when it is ready; the CPU still moves the word",
        "answer": "Interrupt-driven I/O"
      },
      {
        "id": "dma",
        "prompt": "A controller moves the block between the device and memory; the CPU is not in that loop",
        "answer": "DMA"
      }
    ],
    "explainEn": "Programmed I/O is also called polling or busy-wait, and CPU involvement is full. Interrupt-driven I/O returns control until the interrupt; involvement while waiting is minimal, but the CPU still moves each word. DMA’s controller moves the block with no CPU copies during the transfer. DCA is the further step for very fast network packets into the last-level cache, and it is not one of these three rows.",
    "explainZh": "程式控制 I/O 又叫輪詢或忙等，CPU 全程參與。中斷驅動 I/O 等到中斷先返嚟，等待時參與少，但每個字仍然係 CPU 搬。DMA 由控制器搬成塊，傳送期間 CPU 唔使逐個字抄。DCA 係再下一步，將極高速網路封包放入最後層快取，唔屬於呢三行。"
  },
  {
    "id": "match-io-app",
    "part": "match",
    "type": "match",
    "source": "2425_2 Q14(a); 2526_1 C3; gap-check R10",
    "stem": "Match each job to the technique the course uses for it.",
    "bank": [
      "Programmed I/O",
      "Interrupt-driven I/O",
      "DMA",
      "DCA"
    ],
    "reuse": false,
    "rows": [
      {
        "id": "sensor",
        "prompt": "Poll a real-time sensor every 1 ms in a status loop",
        "answer": "Programmed I/O"
      },
      {
        "id": "key",
        "prompt": "Read one key press while the CPU should keep doing other work",
        "answer": "Interrupt-driven I/O"
      },
      {
        "id": "disk",
        "prompt": "Copy a large file from disk into main memory",
        "answer": "DMA"
      },
      {
        "id": "net",
        "prompt": "Place high-rate network packets into the CPU’s last-level cache",
        "answer": "DCA"
      }
    ],
    "explainEn": "The application row used in the recent papers is: tight sensor polling is programmed I/O; a key press that must not stall the CPU is interrupt-driven I/O; a large disk-to-memory copy is DMA; cutting the DRAM round-trip on fast network packets is DCA. Ordinary DMA writes packets into DRAM and can invalidate cache lines. DCA aims the data at the last-level cache instead.",
    "explainZh": "近屆嘅應用配對係：密密輪詢感測器係程式控制 I/O；一個唔可以拖死 CPU 嘅按鍵係中斷驅動 I/O；磁碟抄一大塊入記憶體係 DMA；高速封包唔想繞去 DRAM 係 DCA。普通 DMA 會將封包寫入 DRAM，仲可能令快取行失效。DCA 改為將資料指向最後層快取。"
  },
  {
    "id": "match-asm",
    "part": "match",
    "type": "match",
    "source": "2526_1 C1 Table 1; 2425_1 Q12",
    "stem": "Match each assembler feature to one-pass or two-pass. The same answer may be used more than once.",
    "bank": [
      "One-pass",
      "Two-pass"
    ],
    "reuse": true,
    "rows": [
      {
        "id": "sym",
        "prompt": "Builds the symbol table on the first scan",
        "answer": "Two-pass"
      },
      {
        "id": "fwd",
        "prompt": "Handles a label that is defined later in the file",
        "answer": "Two-pass"
      },
      {
        "id": "fast",
        "prompt": "Generally faster, because the source is scanned once",
        "answer": "One-pass"
      },
      {
        "id": "weak",
        "prompt": "Its weak spot is a forward reference",
        "answer": "One-pass"
      },
      {
        "id": "now",
        "prompt": "Can emit object code immediately, with no intermediate file",
        "answer": "One-pass"
      }
    ],
    "explainEn": "Two-pass spends the first scan on the symbol table, which is why forward references are safe and why an intermediate file may exist. One-pass scans once and can emit code immediately, so it is generally faster, but a label it has not seen yet is its limitation. “Faster” and “better at forward references” are not the same assembler.",
    "explainZh": "兩遍用第一次掃描起符號表，所以向前引用安全，亦可能有中間檔。一遍只掃一次，可以即時出碼，所以通常快啲，但未見過嘅標籤就係佢嘅弱點。「更快」同「更擅長向前引用」唔係同一個組譯器。"
  },
  {
    "id": "match-rom",
    "part": "match",
    "type": "match",
    "source": "2526_2 C1; checklist ROM family",
    "stem": "Match each memory to the way it is erased or programmed. Every bank term is used once.",
    "bank": [
      "Cannot be erased",
      "Programmed once",
      "Ultraviolet, whole chip",
      "Electrical, by byte",
      "Electrical, by block"
    ],
    "reuse": false,
    "rows": [
      {
        "id": "rom",
        "prompt": "Mask ROM, factory pattern for a mass-produced part",
        "answer": "Cannot be erased"
      },
      {
        "id": "prom",
        "prompt": "PROM, written electrically after manufacture",
        "answer": "Programmed once"
      },
      {
        "id": "eprom",
        "prompt": "EPROM, cleared through a quartz window",
        "answer": "Ultraviolet, whole chip"
      },
      {
        "id": "eep",
        "prompt": "EEPROM, a few bytes of settings that must survive power-off",
        "answer": "Electrical, by byte"
      },
      {
        "id": "flash",
        "prompt": "Flash program memory in a microcontroller",
        "answer": "Electrical, by block"
      }
    ],
    "explainEn": "Mask ROM cannot be erased. PROM is one-time. EPROM is ultraviolet and whole-chip. EEPROM is electrical and byte-sized, which is why a few alarm times or calibration bytes sit there. Flash is electrical by block or sector and holds the program. All five keep their contents with the power off.",
    "explainZh": "Mask ROM 唔可以擦。PROM 只可以寫一次。EPROM 係紫外光、成粒擦。EEPROM 用電、按 byte 擦，所以少量鬧鐘時間或校正值會放喺度。Flash 用電按區塊或扇區擦，用來放程式。五種斷電都留得住內容。"
  },
  {
    "id": "match-regs",
    "part": "match",
    "type": "match",
    "source": "2526_2 C2(a) Tables 4–5",
    "stem": "Match each statement to PC, IR or AC. PC is used more than once.",
    "bank": [
      "PC",
      "IR",
      "AC"
    ],
    "reuse": true,
    "rows": [
      {
        "id": "auto",
        "prompt": "Updated as a matter of course after every fetch",
        "answer": "PC"
      },
      {
        "id": "next",
        "prompt": "Its value is where the CPU looks for the next instruction",
        "answer": "PC"
      },
      {
        "id": "buf",
        "prompt": "Holds the instruction the control unit is decoding",
        "answer": "IR"
      },
      {
        "id": "alu",
        "prompt": "Holds the ALU result of an arithmetic instruction",
        "answer": "AC"
      }
    ],
    "explainEn": "“Automatically updated after every fetch” and “where is the next instruction” are both the PC. Fetch does Mem[PC] → IR and then PC ← PC + 1, so after fetch the PC is already on the next instruction. The IR is the buffer between memory and the control unit during decode. The AC holds the intermediate data value, such as a sum. Decode does not write the AC, and it does not increment the PC again.",
    "explainZh": "「每次 Fetch 之後都會更新」同「下一條指令喺邊」都係 PC。Fetch 做 Mem[PC] → IR，然後 PC ← PC + 1，所以攞完指 PC 已經指住下一條。IR 係解碼時記憶體同控制單元之間嘅緩衝。AC 放中間數據，例如一個和。Decode 唔會寫 AC，亦唔會再加 PC。"
  },
  {
    "id": "class-thermostat",
    "part": "embed-class",
    "type": "classify",
    "source": "2324_2 Q14(b); 2425_2_LA Q14(b); 2425_1 Q14(b)",
    "stem": "Is this an embedded system?",
    "example": "A smart thermostat that senses room temperature and switches a heater",
    "answer": "yes",
    "explainEn": "The test used on the recent papers is: dedicated hardware plus software, built into a device, that senses, processes and acts for one fixed purpose. This one passes: it is a fixed-purpose device with a temperature sensor and a controller in the product. It then acts by switching the heater or cooler. A general-purpose PC, a passive tank, and a piece of desktop software do not pass that test.",
    "explainZh": "近屆用嘅測試係：專用硬件加軟件，嵌喺一部裝置入面，為一個固定用途去感測、處理同行動。呢個例子通過：it is a fixed-purpose device with a temperature sensor and a controller in the product.然後佢嘅行動係switching the heater or cooler.通用 PC、被動水箱、同純桌面軟件都過唔到呢個測試。"
  },
  {
    "id": "class-microwave",
    "part": "embed-class",
    "type": "classify",
    "source": "2324_2 Q14(b); 2425_2_LA Q14(b); 2425_1 Q14(b)",
    "stem": "Is this an embedded system?",
    "example": "A microwave oven that senses the door and keypad and runs the magnetron for a chosen time",
    "answer": "yes",
    "explainEn": "The test used on the recent papers is: dedicated hardware plus software, built into a device, that senses, processes and acts for one fixed purpose. This one passes: the controller, keypad and door sense are built into the oven for cooking. It then acts by running the magnetron and updating the display. A general-purpose PC, a passive tank, and a piece of desktop software do not pass that test.",
    "explainZh": "近屆用嘅測試係：專用硬件加軟件，嵌喺一部裝置入面，為一個固定用途去感測、處理同行動。呢個例子通過：the controller, keypad and door sense are built into the oven for cooking.然後佢嘅行動係running the magnetron and updating the display.通用 PC、被動水箱、同純桌面軟件都過唔到呢個測試。"
  },
  {
    "id": "class-pacemaker",
    "part": "embed-class",
    "type": "classify",
    "source": "2324_2 Q14(b); 2425_2_LA Q14(b); 2425_1 Q14(b)",
    "stem": "Is this an embedded system?",
    "example": "A pacemaker that senses heart rhythm and stimulates the heart",
    "answer": "yes",
    "explainEn": "The test used on the recent papers is: dedicated hardware plus software, built into a device, that senses, processes and acts for one fixed purpose. This one passes: it is dedicated hardware and software inside the body for one medical job. It then acts by delivering pacing pulses. A general-purpose PC, a passive tank, and a piece of desktop software do not pass that test.",
    "explainZh": "近屆用嘅測試係：專用硬件加軟件，嵌喺一部裝置入面，為一個固定用途去感測、處理同行動。呢個例子通過：it is dedicated hardware and software inside the body for one medical job.然後佢嘅行動係delivering pacing pulses.通用 PC、被動水箱、同純桌面軟件都過唔到呢個測試。"
  },
  {
    "id": "class-fitness",
    "part": "embed-class",
    "type": "classify",
    "source": "2324_2 Q14(b); 2425_2_LA Q14(b); 2425_1 Q14(b)",
    "stem": "Is this an embedded system?",
    "example": "A fitness tracker that senses motion and heart rate and records the workout",
    "answer": "yes",
    "explainEn": "The test used on the recent papers is: dedicated hardware plus software, built into a device, that senses, processes and acts for one fixed purpose. This one passes: the sensors and the firmware are built into the wearable for that job. It then acts by storing the activity and driving its display. A general-purpose PC, a passive tank, and a piece of desktop software do not pass that test.",
    "explainZh": "近屆用嘅測試係：專用硬件加軟件，嵌喺一部裝置入面，為一個固定用途去感測、處理同行動。呢個例子通過：the sensors and the firmware are built into the wearable for that job.然後佢嘅行動係storing the activity and driving its display.通用 PC、被動水箱、同純桌面軟件都過唔到呢個測試。"
  },
  {
    "id": "class-coffee",
    "part": "embed-class",
    "type": "classify",
    "source": "2324_2 Q14(b); 2425_2_LA Q14(b); 2425_1 Q14(b)",
    "stem": "Is this an embedded system?",
    "example": "A coffee maker that senses the water level and brew button and heats the water",
    "answer": "yes",
    "explainEn": "The test used on the recent papers is: dedicated hardware plus software, built into a device, that senses, processes and acts for one fixed purpose. This one passes: the heater, pump and button are built in for brewing. It then acts by heating the water and running the pump. A general-purpose PC, a passive tank, and a piece of desktop software do not pass that test.",
    "explainZh": "近屆用嘅測試係：專用硬件加軟件，嵌喺一部裝置入面，為一個固定用途去感測、處理同行動。呢個例子通過：the heater, pump and button are built in for brewing.然後佢嘅行動係heating the water and running the pump.通用 PC、被動水箱、同純桌面軟件都過唔到呢個測試。"
  },
  {
    "id": "class-nav",
    "part": "embed-class",
    "type": "classify",
    "source": "2324_2 Q14(b); 2425_2_LA Q14(b); 2425_1 Q14(b)",
    "stem": "Is this an embedded system?",
    "example": "A car navigation unit that senses position and drives the route display",
    "answer": "yes",
    "explainEn": "The test used on the recent papers is: dedicated hardware plus software, built into a device, that senses, processes and acts for one fixed purpose. This one passes: it is a fixed-purpose computer built into the car. It then acts by updating the map and the spoken prompts. A general-purpose PC, a passive tank, and a piece of desktop software do not pass that test.",
    "explainZh": "近屆用嘅測試係：專用硬件加軟件，嵌喺一部裝置入面，為一個固定用途去感測、處理同行動。呢個例子通過：it is a fixed-purpose computer built into the car.然後佢嘅行動係updating the map and the spoken prompts.通用 PC、被動水箱、同純桌面軟件都過唔到呢個測試。"
  },
  {
    "id": "class-insulin",
    "part": "embed-class",
    "type": "classify",
    "source": "2324_2 Q14(b); 2425_2_LA Q14(b); 2425_1 Q14(b)",
    "stem": "Is this an embedded system?",
    "example": "An insulin pump that senses glucose and delivers a dose",
    "answer": "yes",
    "explainEn": "The test used on the recent papers is: dedicated hardware plus software, built into a device, that senses, processes and acts for one fixed purpose. This one passes: the sensor, pump and controller are built into one medical device. It then acts by metering the insulin. A general-purpose PC, a passive tank, and a piece of desktop software do not pass that test.",
    "explainZh": "近屆用嘅測試係：專用硬件加軟件，嵌喺一部裝置入面，為一個固定用途去感測、處理同行動。呢個例子通過：the sensor, pump and controller are built into one medical device.然後佢嘅行動係metering the insulin.通用 PC、被動水箱、同純桌面軟件都過唔到呢個測試。"
  },
  {
    "id": "class-traffic",
    "part": "embed-class",
    "type": "classify",
    "source": "2324_2 Q14(b); 2425_2_LA Q14(b); 2425_1 Q14(b)",
    "stem": "Is this an embedded system?",
    "example": "An intelligent traffic light that senses the queue and changes the lamps",
    "answer": "yes",
    "explainEn": "The test used on the recent papers is: dedicated hardware plus software, built into a device, that senses, processes and acts for one fixed purpose. This one passes: the detector and the controller are built into the junction for that job. It then acts by switching the red, amber and green lamps. A general-purpose PC, a passive tank, and a piece of desktop software do not pass that test.",
    "explainZh": "近屆用嘅測試係：專用硬件加軟件，嵌喺一部裝置入面，為一個固定用途去感測、處理同行動。呢個例子通過：the detector and the controller are built into the junction for that job.然後佢嘅行動係switching the red, amber and green lamps.通用 PC、被動水箱、同純桌面軟件都過唔到呢個測試。"
  },
  {
    "id": "class-fms",
    "part": "embed-class",
    "type": "classify",
    "source": "2324_2 Q14(b); 2425_2_LA Q14(b); 2425_1 Q14(b)",
    "stem": "Is this an embedded system?",
    "example": "A flight-management system built into an aircraft to sense navigation data and fly the planned route",
    "answer": "yes",
    "explainEn": "The test used on the recent papers is: dedicated hardware plus software, built into a device, that senses, processes and acts for one fixed purpose. This one passes: it is dedicated avionics, not a general-purpose computer the crew uses for arbitrary software. It then acts by commanding the flight path. A general-purpose PC, a passive tank, and a piece of desktop software do not pass that test.",
    "explainZh": "近屆用嘅測試係：專用硬件加軟件，嵌喺一部裝置入面，為一個固定用途去感測、處理同行動。呢個例子通過：it is dedicated avionics, not a general-purpose computer the crew uses for arbitrary software.然後佢嘅行動係commanding the flight path.通用 PC、被動水箱、同純桌面軟件都過唔到呢個測試。"
  },
  {
    "id": "class-console-sw",
    "part": "embed-class",
    "type": "classify",
    "source": "2324_2 Q14(b); 2425_2_LA Q14(b); notes Slot 5",
    "stem": "Is this an embedded system?",
    "example": "Software that manages a desktop gaming console",
    "answer": "no",
    "explainEn": "The test used on the recent papers is: dedicated hardware plus software, built into a device, that senses, processes and acts for one fixed purpose. This one fails. The manager is software only. The console itself is a general-purpose machine that runs whatever title is loaded, so this example is not a device built to sense, process and act for one fixed purpose.",
    "explainZh": "近屆用嘅測試係：專用硬件加軟件，嵌喺一部裝置入面，為一個固定用途去感測、處理同行動。呢個例子唔通過。呢個管理者只係軟件。遊戲主機本身係通用機器，載入邊套遊戲就跑邊套，所以唔係為一個固定用途而嵌住去感測、處理同行動嘅裝置。"
  },
  {
    "id": "class-os-pc",
    "part": "embed-class",
    "type": "classify",
    "source": "2324_2 Q14(b); 2425_2_LA Q14(b); notes Slot 5",
    "stem": "Is this an embedded system?",
    "example": "An operating system running on a PC",
    "answer": "no",
    "explainEn": "The test used on the recent papers is: dedicated hardware plus software, built into a device, that senses, processes and acts for one fixed purpose. This one fails. A PC operating system is general-purpose software. It is not dedicated hardware built into a product for one fixed sense-process-act job.",
    "explainZh": "近屆用嘅測試係：專用硬件加軟件，嵌喺一部裝置入面，為一個固定用途去感測、處理同行動。呢個例子唔通過。PC 上嘅作業系統係通用軟件。佢唔係嵌喺一件產品入面、為一個固定感測—處理—行動工作而造嘅專用硬件。"
  },
  {
    "id": "class-tank",
    "part": "embed-class",
    "type": "classify",
    "source": "2324_2 Q14(b); 2425_2_LA Q14(b); notes Slot 5",
    "stem": "Is this an embedded system?",
    "example": "A rooftop water tank",
    "answer": "no",
    "explainEn": "The test used on the recent papers is: dedicated hardware plus software, built into a device, that senses, processes and acts for one fixed purpose. This one fails. A tank is passive. It has no processor, no program, and no sense-process-act loop, so it is not an embedded system.",
    "explainZh": "近屆用嘅測試係：專用硬件加軟件，嵌喺一部裝置入面，為一個固定用途去感測、處理同行動。呢個例子唔通過。水箱係被動物件。冇處理器、冇程式、亦冇感測—處理—行動迴圈，所以唔係嵌入式系統。"
  }
];
