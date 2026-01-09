document.addEventListener('DOMContentLoaded', () => {
    // --- Existing Animation & UI Logic ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(10, 14, 23, 0.9)';
            nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
        } else {
            nav.style.background = 'rgba(10, 14, 23, 0.7)';
            nav.style.boxShadow = 'none';
        }
    });

    // --- Definition Modal Logic ---
    window.openDefinitionModal = function () {
        const modal = document.getElementById('definition-modal');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    window.closeDefinitionModal = function () {
        const modal = document.getElementById('definition-modal');
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Close modal when clicking outside
    const modal = document.getElementById('definition-modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeDefinitionModal();
            }
        });
    }

    // --- Rights Section Modal Logic ---
    window.openRightModal = function (modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    window.closeRightModal = function (modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    // Close rights modals when clicking outside
    document.querySelectorAll('.rights-modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });

    // --- Safety Section Modal Logic ---
    window.openSafetyModal = function () {
        const modal = document.getElementById('safety-modal');
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    window.closeSafetyModal = function () {
        const modal = document.getElementById('safety-modal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    // Close safety modal when clicking outside
    const safetyModal = document.getElementById('safety-modal');
    if (safetyModal) {
        safetyModal.addEventListener('click', (e) => {
            if (e.target === safetyModal) {
                closeSafetyModal();
            }
        });
    }

    // --- 3D Tilt Effect for Cards ---
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate rotation based on cursor position
            // Center of the card is (0,0) implication
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max tilt 10deg
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });
});

// --- Quiz Logic ---

const quizData = [
    {
        question: "พลเมืองดิจิทัล (Digital Citizen) หมายถึงใคร?",
        options: ["ผู้ที่ใช้อินเทอร์เน็ตเพื่อความบันเทิง", "ผู้ที่มีทักษะในการใช้เทคโนโลยีและมีความรับผิดชอบต่อสังคมออนไลน์", "ผู้ที่ทำงานในบริษัทเทคโนโลยี", "ผู้ที่มีสมาร์ทโฟนมากกว่า 1 เครื่อง"],
        correct: 1,
        explanation: "พลเมืองดิจิทัลคือผู้ที่ใช้เทคโนโลยีอย่างเข้าใจ มีวิจารณญาณ และรับผิดชอบ"
    },
    {
        question: "องค์ประกอบของความเป็นพลเมืองดิจิทัลมีกี่ด้าน?",
        options: ["3 ด้าน", "5 ด้าน", "8 ด้าน", "9 ด้าน"],
        correct: 3,
        explanation: "โดยทั่วไปแบ่งเป็น 9 ด้าน (9 Elements of Digital Citizenship)"
    },
    {
        question: "ข้อใดคือสิทธิ (Rights) ของพลเมืองดิจิทัล?",
        options: ["การโพสต์ด่าผู้อื่น", "ความเป็นส่วนตัว (Privacy)", "การแชร์ข่าวปลอม", "การละเมิดลิขสิทธิ์"],
        correct: 1,
        explanation: "ทุกคนมีสิทธิในความเป็นส่วนตัวและการได้รับการคุ้มครองข้อมูล"
    },
    {
        question: "Digital Footprint คืออะไร?",
        options: ["รอยเท้าเวลาเดิน", "ร่องรอยดิจิทัลที่ผู้ใช้ฝากไว้บนอินเทอร์เน็ต", "ลายนิ้วมือสแกนเข้างาน", "รองเท้าอัจฉริยะ"],
        correct: 1,
        explanation: "สิ่งที่ทำบนโลกออนไลน์จะทิ้งร่องรอยไว้เสมอ เช่น โพสต์ คอมเมนต์ ประวัติการค้นหา"
    },
    {
        question: "การกระทำใดถือเป็น Cyberbullying?",
        options: ["กดไลค์รูปเพื่อน", "คอมเมนต์ชม", "โพสต์รูปตัดต่อล้อเลียนให้ผู้อื่นอับอาย", "แชร์ข่าวสารความรู้"],
        correct: 2,
        explanation: "การกลั่นแกล้ง รังแก หรือทำให้ผู้อื่นอับอายผ่านสื่อออนไลน์ถือเป็น Cyberbullying"
    },
    {
        question: "หากพบข่าวปลอม (Fake News) ควรทำอย่างไร?",
        options: ["แชร์ทันที", "ตรวจสอบแหล่งที่มาก่อนเชื่อ", "ด่าคนโพสต์", "ปล่อยผ่าน"],
        correct: 1,
        explanation: "ควรตรวจสอบความน่าเชื่อถือกับแหล่งข่าวหลักก่อนเสมอ"
    },
    {
        question: "Digital Literacy หมายถึงอะไร?",
        options: ["การซื้อของออนไลน์เก่ง", "การรู้เท่าทันสื่อดิจิทัล", "การเล่นเกมเก่ง", "การซ่อมคอมพิวเตอร์"],
        correct: 1,
        explanation: "คือทักษะในการวิเคราะห์ ประเมิน และจัดการข้อมูลข่าวสารต่างๆ"
    },
    {
        question: "รหัสผ่านที่ปลอดภัยควรมีลักษณะอย่างไร?",
        options: ["123456", "วันเดือนปีเกิด", "ชื่อตัวเอง", "ผสมตัวเลข ตัวอักษร และอักขระพิเศษ"],
        correct: 3,
        explanation: "ควรมีความยาวและซับซ้อน (Strong Password) เพื่อป้องกันการคาดเดา"
    },
    {
        question: "PDPA เกี่ยวข้องกับเรื่องใด?",
        options: ["การเกษตร", "การคุ้มครองข้อมูลส่วนบุคคล", "การจราจร", "การศึกษา"],
        correct: 1,
        explanation: "พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (Personal Data Protection Act)"
    },
    {
        question: "ข้อใดคือการใช้เทคโนโลยีอย่างมีจริยธรรม?",
        options: ["การดาวน์โหลดหนังเถื่อน", "การคัดลอกงานเพื่อน", "การอ้างอิงแหล่งที่มาเมื่อนำข้อมูลมาใช้", "การแอบใช้อินเทอร์เน็ตคนอื่น"],
        correct: 2,
        explanation: "การให้เครดิตแหล่งที่มาแสดงถึงความเคารพในทรัพย์สินทางปัญญา"
    },
    {
        question: "Digital Balance คืออะไร?",
        options: ["การชั่งน้ำหนักดิจิทัล", "การปรับสมดุลแสงหน้าจอ", "การแบ่งเวลาการใช้งานหน้าจอให้เหมาะสม", "การเติมเงินมือถือ"],
        correct: 2,
        explanation: "การรู้จักจัดสรรเวลา ไม่เสพติดหน้าจอจนเสียสุขภาพ"
    },
    {
        question: "ข้อใดคือมารยาทในโลกออนไลน์ (Netiquette)?",
        options: ["ใช้ตัวพิมพ์ใหญ่ทั้งหมด (ตะโกน)", "ใช้คำหยาบคาย", "เคารพความคิดเห็นที่แตกต่าง", "สแปมข้อความ"],
        correct: 2,
        explanation: "เราควรเคารพผู้อื่นเช่นเดียวกับในชีวิตจริง"
    },
    {
        question: "การ Phishing คืออะไร?",
        options: ["การตกปลาออนไลน์", "การหลอกลวงเพื่อขโมยข้อมูลส่วนตัว", "การซ่อมเว็บไซต์", "การสร้างกราฟิก"],
        correct: 1,
        explanation: "มักมาในรูปแบบอีเมลหรือเว็บปลอมเพื่อหลอกให้กรอกรหัสผ่าน"
    },
    {
        question: "หากโดน Cyberbullying ควรทำอย่างไรเป็นอันดับแรก?",
        options: ["โต้ตอบด้วยความรุนแรง", "เก็บหลักฐานและบล็อกผู้กระทำ", "ปิดบัญชีหนี", "ร้องไห้คนเดียว"],
        correct: 1,
        explanation: "ควรรวบรวมหลักฐานและแจ้งผู้ปกครองหรือผู้ดูแลระบบ อย่าโต้ตอบ"
    },
    {
        question: "ข้อมูลชนิดใด ไม่ควร เปิดเผยในที่สาธารณะ?",
        options: ["ชื่อเล่น", "เลขบัตรประชาชน", "อาหารที่ชอบ", "สีที่ชอบ"],
        correct: 1,
        explanation: "เลขบัตรประชาชนเป็นข้อมูลส่วนบุคคลที่สำคัญมาก"
    },
    {
        question: "Digital Empathy คือ?",
        options: ["ความเกลียดชัง", "ความเห็นอกเห็นใจในโลกดิจิทัล", "ความเฉยชา", "ความสนุกสนาน"],
        correct: 1,
        explanation: "การเอาใจเขามาใส่ใจเรา ไม่ด่วนตัดสินผู้อื่น"
    },
    {
        question: "ข้อใดเป็นภัยคุกคามทางไซเบอร์?",
        options: ["Malware", "Software", "Hardware", "Freeware"],
        correct: 0,
        explanation: "Malware คือโปรแกรมประสงค์ร้าย เช่น ไวรัส"
    },
    {
        question: "การยืนยันตัวตนแบบ 2 ปัจจัย (2FA) คืออะไร?",
        options: ["ใช้รหัสผ่าน 2 ตัว", "ใช้รหัสผ่านคู่กับรหัส OTP หรือแอปยืนยัน", "ล็อกอิน 2 เครื่อง", "มีอีเมล 2 ชื่อ"],
        correct: 1,
        explanation: "เพิ่มความปลอดภัยอีกชั้นนอกเหนือจากรหัสผ่าน"
    },
    {
        question: "ข้อใดไม่ใช่หน้าที่ของพลเมืองดิจิทัล?",
        options: ["ปฏิบัติตามกฎหมาย", "ละเมิดสิทธิผู้อื่น", "ช่วยดูแลสังคมออนไลน์", "ใช้เทคโนโลยีอย่างสร้างสรรค์"],
        correct: 1,
        explanation: "การละเมิดสิทธิผู้อื่นเป็นการกระทำที่ผิด"
    },
    {
        question: "Screen Time ที่เหมาะสมสำหรับวัยรุ่นคือ?",
        options: ["24 ชั่วโมง", "ไม่ควรเกิน 2-4 ชั่วโมงเพื่อความบันเทิง", "10 ชั่วโมง", "เท่าไหร่ก็ได้"],
        correct: 1,
        explanation: "ควรจำกัดเพื่อสุขภาพกายและสายตา"
    },
    {
        question: "ข้อใดคือการละเมิดลิขสิทธิ์?",
        options: ["ซื้อเพลงถูกลิขสิทธิ์", "ดูหนังผ่านเว็บเถื่อน", "แชร์โพสต์โดยกดปุ่มแชร์", "เขียนบทความเอง"],
        correct: 1,
        explanation: "การดูหรือแจกจ่ายเนื้อหาที่มีลิขสิทธิ์โดยไม่ได้รับอนุญาต"
    },
    {
        question: "Digital Access หมายถึง?",
        options: ["การเข้าถึงเทคโนโลยีอย่างเท่าเทียม", "การเข้าเว็บพนัน", "การแฮ็กระบบ", "การปิดกั้นการมองเห็น"],
        correct: 0,
        explanation: "โอกาสในการเข้าถึงข้อมูลข่าวสารและเทคโนโลยีของทุกคน"
    },
    {
        question: "Digital Commerce เกี่ยวกับอะไร?",
        options: ["การเรียนออนไลน์", "การซื้อขายสินค้าออนไลน์", "การเล่นเกม", "การดูหนัง"],
        correct: 1,
        explanation: "การทำธุรกรรมทางอิเล็กทรอนิกส์ที่มีความปลอดภัย"
    },
    {
        question: "ข้อใดเป็นตัวอย่างของ Digital Footprint เชิงลบ?",
        options: ["โพสต์รูปไปทำบุญ", "โพสต์ข้อความเหยียดเชื้อชาติ", "คอมเมนต์ให้กำลังใจเพื่อน", "แชร์ความรู้"],
        correct: 1,
        explanation: "สิ่งนี้จะติดตัวไปและอาจส่งผลกระทบต่อการสมัครงานในอนาคต"
    },
    {
        question: "Hacker สีขาว (White Hat) คือ?",
        options: ["แฮ็กเกอร์ใจร้าย", "แฮ็กเกอร์ที่เจาะระบบเพื่อตรวจสอบความปลอดภัย", "แฮ็กเกอร์ที่ขโมยเงิน", "คนขายหมวก"],
        correct: 1,
        explanation: "ผู้เชี่ยวชาญที่ช่วยองค์กรหาช่องโหว่เพื่อป้องกัน"
    },
    {
        question: "Ransomware คืออะไร?",
        options: ["โปรแกรมเรียกค่าไถ่ข้อมูล", "โปรแกรมล้างเครื่อง", "โปรแกรมดูหนัง", "โปรแกรมแชท"],
        correct: 0,
        explanation: "มัลแวร์ที่ล็อกไฟล์และเรียกเงินค่าไถ่เพื่อปลดล็อก"
    },
    {
        question: "ข้อใดคือพฤติกรรมเสี่ยงในการใช้ Social Media?",
        options: ["ตั้งค่าเป็นส่วนตัว", "รับแอดคนแปลกหน้าทุกคน", "คัดกรองเพื่อน", "คิดก่อนโพสต์"],
        correct: 1,
        explanation: "คนแปลกหน้าอาจเป็นมิจฉาชีพแฝงตัวมา"
    },
    {
        question: "หลักการ THINK ก่อนโพสต์ ตัว T ย่อมาจาก?",
        options: ["True (เป็นความจริงไหม)", "Time (เวลา)", "Talk (พูด)", "Touch (สัมผัส)"],
        correct: 0,
        explanation: "T = Is it True? (จริงไหม)"
    },
    {
        question: "ตัว H ใน THINK ย่อมาจาก?",
        options: ["Helpful (เป็นประโยชน์ไหม)", "Hungry (หิว)", "Happy (มีความสุข)", "Hot (ร้อน)"],
        correct: 0,
        explanation: "H = Is it Helpful? (มีประโยชน์ไหม)"
    },
    {
        question: "ตัว I ใน THINK ย่อมาจาก?",
        options: ["Illegal (ผิดกฎหมาย)", "Inspiring (สร้างแรงบันดาลใจ)", "Ice (น้ำแข็ง)", "Ink (หมึก)"],
        correct: 1,
        explanation: "I = Is it Inspiring? (สร้างสรรค์/สร้างแรงบันดาลใจไหม) หรือบางตำราใช้ Illegal (ไม่ผิดกฎหมาย)"
    },
    {
        question: "ตัว N ใน THINK ย่อมาจาก?",
        options: ["No (ไม่)", "Necessary (จำเป็นไหม)", "Name (ชื่อ)", "Night (กลางคืน)"],
        correct: 1,
        explanation: "N = Is it Necessary? (จำเป็นต้องโพสต์ไหม)"
    },
    {
        question: "ตัว K ใน THINK ย่อมาจาก?",
        options: ["Kind (สุภาพ/ใจดี)", "King (ราชา)", "Key (กุญแจ)", "Kite (ว่าว)"],
        correct: 0,
        explanation: "K = Is it Kind? (สุภาพ/ไม่ทำร้ายใครไหม)"
    },
    {
        question: "การ Clickbait คือ?",
        options: ["การตกปลา", "การพาดหัวข่าวเกินจริงเพื่อเรียกยอดวิว", "การกดไลค์", "การแบน"],
        correct: 1,
        explanation: "มักใช้ข้อความเร้าอารมณ์แต่เนื้อหาอาจไม่มีสาระ"
    },
    {
        question: "ข้อใดช่วยลดปัญหาขยะอิเล็กทรอนิกส์ (E-Waste)?",
        options: ["ทิ้งลงถังขยะทั่วไป", "เปลี่ยนมือถือทุกปี", "แยกทิ้งในจุดรับทิ้งขยะอันตราย", "เผาทำลาย"],
        correct: 2,
        explanation: "ขยะอิเล็กทรอนิกส์มีสารพิษ ต้องกำจัดอย่างถูกวิธี"
    },
    {
        question: "กฎหมายคอมพิวเตอร์ฉบับปัจจุบันของไทยคือปีใด?",
        options: ["2540", "2550 (แก้ไข 2560)", "2565", "2535"],
        correct: 1,
        explanation: "พ.ร.บ. ว่าด้วยการกระทำความผิดเกี่ยวกับคอมพิวเตอร์"
    },
    {
        question: "การแอบเข้าสู่ระบบคอมพิวเตอร์ของผู้อื่น มีความผิดหรือไม่?",
        options: ["ไม่ผิดถ้าไม่ได้ขโมยอะไร", "ผิดกฎหมายคอมพิวเตอร์", "ไม่ผิดถ้าเป็นเพื่อนกัน", "ผิดแค่ตักเตือน"],
        correct: 1,
        explanation: "การเข้าถึงโดยมิชอบมีความผิดทางอาญา"
    },
    {
        question: "FOMO ย่อมาจาก?",
        options: ["Fear Of Missing Out", "Fear Of Moving On", "Fan Of Mickey Only", "For Old Man Only"],
        correct: 0,
        explanation: "อาการกลัวตกข่าวหรือกลัวพลาดกระแสในโลกออนไลน์"
    },
    {
        question: "JOMO คืออะไร?",
        options: ["Joy Of Missing Out", "Jump Over Moon", "Joy Of Moving On", "Just One Moment"],
        correct: 0,
        explanation: "ความสุขจากการได้ปลีกตัวจากโลกออนไลน์ (ตรงข้ามกับ FOMO)"
    },
    {
        question: "ใครคือผู้ที่ควรดูแลความปลอดภัยในโลกออนไลน์มากที่สุด?",
        options: ["ตำรวจ", "ผู้ให้บริการอินเทอร์เน็ต", "ตัวเราเอง", "ครู"],
        correct: 2,
        explanation: "ความปลอดภัยเริ่มต้นที่ความตระหนักรู้ของตัวเรา"
    },
    {
        question: "พลเมืองดิจิทัลที่ดีส่งผลอย่างไรต่อสังคม?",
        options: ["สังคมสงบสุขและปลอดภัยขึ้น", "เกิดความวุ่นวาย", "อินเทอร์เน็ตช้าลง", "ไม่มีผลอะไร"],
        correct: 0,
        explanation: "ช่วยลดความขัดแย้งและสร้างสภาพแวดล้อมที่สร้างสรรค์"
    }
];

let currentQuestion = 0;
let score = 0;

function startQuiz() {
    document.getElementById('quiz-start').style.display = 'none';
    document.getElementById('quiz-game').style.display = 'block';
    currentQuestion = 0;
    score = 0;
    updateScore();
    renderQuestion();
}

function renderQuestion() {
    if (currentQuestion >= quizData.length) {
        showResult();
        return;
    }

    const q = quizData[currentQuestion];
    document.getElementById('question-count').innerText = `ข้อที่ ${currentQuestion + 1}/${quizData.length}`;
    document.getElementById('question-text').innerText = q.question;
    document.getElementById('feedback-section').innerHTML = '';
    document.getElementById('next-btn').style.display = 'none';

    const optionsDiv = document.getElementById('options-container');
    optionsDiv.innerHTML = '';

    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index, btn);
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, btnElement) {
    const q = quizData[currentQuestion];
    const options = document.querySelectorAll('.option-btn');

    // Disable all buttons
    options.forEach(btn => btn.disabled = true);

    const feedbackDiv = document.getElementById('feedback-section');

    if (selectedIndex === q.correct) {
        btnElement.classList.add('correct');
        score++;
        updateScore();
        feedbackDiv.innerHTML = `<p class="feedback-text" style="color: #00ff80;">ถูกต้อง! <span style="font-size: 0.9em; color: #b0c4de;">${q.explanation}</span></p>`;
    } else {
        btnElement.classList.add('wrong');
        options[q.correct].classList.add('correct');
        feedbackDiv.innerHTML = `<p class="feedback-text" style="color: #ff0050;">ผิด! <span style="font-size: 0.9em; color: #b0c4de;">คำตอบที่ถูกคือ "${q.options[q.correct]}" (${q.explanation})</span></p>`;
    }

    document.getElementById('next-btn').style.display = 'inline-block';
}

function nextQuestion() {
    currentQuestion++;
    renderQuestion();
}

function updateScore() {
    document.getElementById('score-live').innerText = `คะแนน: ${score}`;
}

function showResult() {
    document.getElementById('quiz-game').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'block';
    document.getElementById('final-score').innerText = `${score}/${quizData.length}`;

    const msg = document.getElementById('final-message');
    if (score >= 35) msg.innerText = "ยอดเยี่ยมมาก! คุณคือสุดยอดพลเมืองดิจิทัล";
    else if (score >= 25) msg.innerText = "ทำได้ดี! คุณมีความรู้พื้นฐานที่ดีเยี่ยม";
    else msg.innerText = "พยายามอีกนิด! ลองทบทวนเนื้อหาแล้วมาเล่นใหม่นะ";
}

function restartQuiz() {
    document.getElementById('quiz-result').style.display = 'none';
    startQuiz();
}

// Make functions global so HTML can access them
window.startQuiz = startQuiz;
window.nextQuestion = nextQuestion;
window.restartQuiz = restartQuiz;
