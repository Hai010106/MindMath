/**
 * MindMath Logic Module
 * Xử lý các quy tắc toán học và trạng thái game
 */

const MindMathLogic = {
    // Phạm vi số: 1 đến 20
    MIN_VAL: 1,
    MAX_VAL: 20,

    // Sinh một số ngẫu nhiên trong khoảng
    getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    // Tạo một câu hỏi mới
    generateQuestion() {
        let a = this.getRandomInt(this.MIN_VAL, this.MAX_VAL);
        let b = this.getRandomInt(this.MIN_VAL, this.MAX_VAL);
        let operator = Math.random() > 0.5 ? '+' : '-';
        
        // Đảm bảo kết quả không âm cho học sinh tiểu học
        if (operator === '-' && a < b) {
            [a, b] = [b, a];
        }

        let correctAnswer = operator === '+' ? a + b : a - b;
        let questionText = `${a} ${operator} ${b} = ?`;

        return {
            text: questionText,
            answer: correctAnswer,
            options: this.generateOptions(correctAnswer)
        };
    },

    // Tạo các phương án trả lời (1 đúng, 3 sai)
    generateOptions(correctAnswer) {
        let options = [correctAnswer];
        
        while (options.length < 4) {
            // Tạo đáp án sai gần với đáp án đúng
            let offset = this.getRandomInt(-5, 5);
            let wrongAnswer = correctAnswer + offset;
            
            // Đảm bảo không trùng và không âm (hoặc nhỏ nhất là 0)
            if (wrongAnswer >= 0 && !options.includes(wrongAnswer)) {
                options.push(wrongAnswer);
            }
        }

        // Trộn ngẫu nhiên các phương án
        return options.sort(() => Math.random() - 0.5);
    }
};
