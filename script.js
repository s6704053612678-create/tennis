let selectedCourtId = null;

function selectCourt(id) {
    // ลบคลาส selected จากสนามอื่นก่อน
    const cards = document.querySelectorAll('.court-card');
    
    // ตรวจสอบว่าสนามที่เลือก (สนามที่ 2) ไม่ว่าง
    if (id === 2) {
        alert("สนามนี้มีผู้ใช้งานอยู่ ไม่สามารถจองได้");
        return;
    }

    cards.forEach(card => card.classList.remove('selected'));

    // เพิ่มคลาส selected ให้สนามที่คลิก
    selectedCourtId = id;
    const currentCard = cards[id-1];
    currentCard.classList.add('selected');

    // อัปเดตข้อความและปุ่ม
    document.getElementById('selection-msg').innerText = `คุณเลือก: สนามที่ ${id}`;
    document.getElementById('bookBtn').disabled = false;
}

document.getElementById('bookBtn').addEventListener('click', () => {
    alert(`การจองสนามที่ ${selectedCourtId} ของคุณเสร็จสมบูรณ์!`);
});