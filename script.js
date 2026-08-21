    /* =================================
       STATE
    ================================= */

    let agentName = "";
    let score = 0;

    let timerSeconds = 15 * 60;
    let timerInterval;

    let timer2Seconds = 10 * 60;
    let timer2Interval;


    /* =================================
       SCREEN NAVIGATION
    ================================= */

    function showScreen(id) {

        document.querySelectorAll(".screen")
            .forEach(screen => {
                screen.classList.remove("active");
            });

        document.getElementById(id)
            .classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    /* =================================
       START
    ================================= */

    function startMission() {

        agentName =
            document.getElementById("agentName")
            .value.trim();

        if (!agentName) {
            showToast(
                "Masukkan nama agen terlebih dahulu!",
                "error"
            );
            return;
        }

        score = 0;

        showScreen("phase1");

        startTimer1();

        showToast(
            "Misi dimulai. Semoga berhasil, Agen!",
            "success"
        );
    }


    /* =================================
       TIMER 1
    ================================= */

    function startTimer1() {

        clearInterval(timerInterval);

        timerSeconds = 15 * 60;

        timerInterval = setInterval(() => {

            timerSeconds--;

            updateTimer(
                "timer",
                timerSeconds
            );

            if (timerSeconds <= 0) {

                clearInterval(timerInterval);

                showToast(
                    "Waktu Fase 1 habis!",
                    "error"
                );

            }

        }, 1000);
    }


    /* =================================
       TIMER 2
    ================================= */

    function startTimer2() {

        clearInterval(timer2Interval);

        timer2Seconds = 10 * 60;

        timer2Interval = setInterval(() => {

            timer2Seconds--;

            updateTimer(
                "timer2",
                timer2Seconds
            );

            if (timer2Seconds <= 0) {

                clearInterval(timer2Interval);

                showToast(
                    "Waktu Fase 2 habis!",
                    "error"
                );

            }

        }, 1000);
    }


    function updateTimer(id, seconds) {

        let minutes =
            Math.floor(seconds / 60);

        let secs =
            seconds % 60;

        document.getElementById(id)
            .textContent =
            String(minutes).padStart(2,"0")
            + ":" +
            String(secs).padStart(2,"0");
    }


    /* =================================
       PHASE 1
    ================================= */

    function normalize(text) {

        return text
            .toLowerCase()
            .trim()
            .replace(/[.,!?]/g,"");
    }


    function checkLiteracy() {

        const correctAnswers = [
            "seperti bayangan",
            "bocor",
            "menelan mentah mentah",
            "angkat tangan",
            "memanas",
            "naik darah",
            "besar kepala"
        ];

        let answers = [];

        for(let i=1;i<=5;i++) {

            let value =
                document.getElementById("l"+i)
                .value;

            if(value.trim()) {
                answers.push(
                    normalize(value)
                );
            }
        }

        let correct = 0;

        answers.forEach(answer => {

            if(
                correctAnswers.some(
                    item =>
                    normalize(item)
                    === answer
                )
            ) {
                correct++;
            }

        });

        if(correct >= 5) {

            score += 30;

            clearInterval(timerInterval);

            showToast(
                "FASE 1 BERHASIL! 30 poin diperoleh.",
                "success"
            );

            setTimeout(() => {

                showScreen("phase2");

                startTimer2();

            }, 1200);

        } else {

            showToast(
                `Baru ${correct}/5 jawaban benar. Cari lagi, Agen!`,
                "error"
            );

        }
    }


    /* =================================
       PHASE 2
    ================================= */

    function checkMath() {

        const equation =
            document.getElementById("equation")
            .value
            .toLowerCase()
            .replace(/\s/g,"");

        const answer =
            document.getElementById("mathAnswer")
            .value;

        const equationCorrect =
            equation === "2x+50=300";

        const answerCorrect =
            Number(answer) === 125;

        if(equationCorrect && answerCorrect) {

            score += 40;

            clearInterval(timer2Interval);

            showToast(
                "Persamaan benar! Kode berhasil ditemukan.",
                "success"
            );

            setTimeout(() => {

                showScreen("vault");

            }, 1200);

        } else {

            showToast(
                "Periksa kembali model persamaan dan nilai x.",
                "error"
            );

        }
    }


    /* =================================
       VAULT
    ================================= */

    function openVault() {

        const code =
            document.getElementById("vaultCode")
            .value;

        if(code === "125") {

            showToast(
                "BRANKAS TERBUKA! 🔓",
                "success"
            );

            setTimeout(() => {

                showScreen("phase3");

            }, 1200);

        } else {

            showToast(
                "Kode salah. Coba analisis kembali persamaannya.",
                "error"
            );

        }

    }


    /* =================================
       PHASE 3
    ================================= */

    function updateCounter() {

        const text =
            document.getElementById("report")
            .value
            .trim();

        if(!text) {

            document.getElementById("wordCount")
                .textContent = "0";

            return;
        }

        const words =
            text.split(/\s+/);

        document.getElementById("wordCount")
            .textContent = words.length;
    }


    function finishMission() {

        const report =
            document.getElementById("report")
            .value.trim();

        const sentences =
            report.split(/[.!?]+/)
            .filter(x => x.trim());

        const words =
            report
            .split(/\s+/)
            .filter(x => x.trim());

        if(sentences.length < 4) {

            showToast(
                "Laporan harus terdiri dari minimal 4 kalimat.",
                "error"
            );

            return;
        }

        if(words.length < 20) {

            showToast(
                "Laporan terlalu pendek. Kembangkan laporanmu!",
                "error"
            );

            return;
        }

        score += 30;

        showResult();

    }


    /* =================================
       RESULT
    ================================= */

    function showResult() {

        document.getElementById("finalName")
            .textContent = agentName;

        document.getElementById("finalScore")
            .textContent = score;

        let rank;

        if(score >= 90) {

            rank = "🥇 MASTER DETECTIVE";

        } else if(score >= 80) {

            rank = "🥈 ELITE DETECTIVE";

        } else if(score >= 70) {

            rank = "🥉 FIELD AGENT";

        } else if(score >= 60) {

            rank = "🔑 JUNIOR AGENT";

        } else {

            rank = "📡 TRAINEE AGENT";

        }

        document.getElementById("rank")
            .textContent = rank;

        showScreen("success");

        showToast(
            "MISSION ACCOMPLISHED!",
            "success"
        );
    }


    /* =================================
       HINT
    ================================= */

    function showHint(number) {

        document.getElementById(
            "hint" + number
        ).style.display = "block";

    }


    /* =================================
       TOAST
    ================================= */

    function showToast(message, type) {

        const toast =
            document.getElementById("toast");

        toast.textContent = message;

        toast.className =
            "toast show " +
            (type === "success"
                ? "success-toast"
                : "error-toast");

        setTimeout(() => {

            toast.classList.remove("show");

        }, 3000);
    }


    /* =================================
       KEYBOARD SHORTCUT
    ================================= */

    document.addEventListener(
        "keydown",
        function(event) {

            if(event.key === "Enter") {

                const active =
                    document.querySelector(
                        ".screen.active"
                    );

                if(active.id === "home") {

                    startMission();

                }

            }

        }
    );