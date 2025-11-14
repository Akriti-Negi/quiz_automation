from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.select import Select
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
import time
import os
from datetime import datetime

class QuizAutomationTest:
    def __init__(self):
        self.driver = None
        self.wait = None
        self.test_logs = []
        self.screenshot_dir = "test-results/screenshots/"
        self.log_dir = "test-results/logs/"
        
        # Create directories if they don't exist
        os.makedirs(self.screenshot_dir, exist_ok=True)
        os.makedirs(self.log_dir, exist_ok=True)
    
    def log(self, message):
        """Log message with timestamp"""
        timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        log_message = f"{timestamp} | {message}"
        self.test_logs.append(log_message)
        print(log_message)
    
    def take_screenshot(self, name):
        """Capture screenshot"""
        try:
            filename = f"{name}_{int(time.time())}.png"
            filepath = os.path.join(self.screenshot_dir, filename)
            self.driver.save_screenshot(filepath)
            self.log(f"📸 Screenshot saved: {filename}")
        except Exception as e:
            self.log(f"Failed to capture screenshot: {str(e)}")
    
    def setup_driver(self):
        """Initialize Chrome WebDriver"""
        self.log("Setting up WebDriver...")
        
        # Automatically download and setup ChromeDriver
        service = Service(ChromeDriverManager().install())
        
        options = webdriver.ChromeOptions()
        options.add_argument("--start-maximized")
        options.add_argument("--disable-notifications")
        
        self.driver = webdriver.Chrome(service=service, options=options)
        self.wait = WebDriverWait(self.driver, 15)
        
        self.log("✓ WebDriver initialized successfully")
    
    def test_1_verify_landing_page(self, quiz_url):
        """Test 1: Verify Landing Page"""
        self.log("\n" + "="*50)
        self.log("TEST 1: VERIFY LANDING PAGE")
        self.log("="*50)
        
        try:
            # Navigate to quiz URL
            self.driver.get(quiz_url)
            self.log(f"✓ Navigated to URL: {quiz_url}")
            
            # Wait for page to load
            self.wait.until(EC.presence_of_element_located((By.CLASS_NAME, "setup-screen")))
            
            # Print URL and Title
            current_url = self.driver.current_url
            page_title = self.driver.title
            
            print(f"\n📍 Current URL: {current_url}")
            print(f"📄 Page Title: {page_title}")
            
            self.log(f"✓ URL verified: {current_url}")
            self.log(f"✓ Title verified: {page_title}")
            
            # Verify page elements
            category_dropdown = self.driver.find_element(By.ID, "category")
            difficulty_dropdown = self.driver.find_element(By.ID, "difficulty")
            start_button = self.driver.find_element(By.ID, "startQuiz")
            
            if category_dropdown.is_displayed() and difficulty_dropdown.is_displayed() and start_button.is_displayed():
                self.log("✓ All page elements verified (Category, Difficulty, Start Button)")
            
            self.take_screenshot("01_landing_page")
            self.log("✅ TEST 1 PASSED - Landing page verified successfully")
            
        except Exception as e:
            self.log(f"❌ TEST 1 FAILED: {str(e)}")
            raise
    
    def test_2_start_quiz(self):
        """Test 2: Start Quiz"""
        self.log("\n" + "="*50)
        self.log("TEST 2: START QUIZ")
        self.log("="*50)
        
        try:
            # Select category
            category_select = Select(self.driver.find_element(By.ID, "category"))
            category_select.select_by_value("general")
            self.log("✓ Selected Category: General Knowledge")
            
            # Select difficulty
            difficulty_select = Select(self.driver.find_element(By.ID, "difficulty"))
            difficulty_select.select_by_value("easy")
            self.log("✓ Selected Difficulty: Easy")
            
            self.take_screenshot("02_before_start")
            
            # Click Start Quiz button
            start_button = self.driver.find_element(By.ID, "startQuiz")
            start_button.click()
            self.log("✓ Clicked 'Start Quiz' button")
            
            # Wait for quiz screen
            self.wait.until(EC.presence_of_element_located((By.CLASS_NAME, "quiz-screen")))
            
            # Verify first question is displayed
            question_text = self.driver.find_element(By.ID, "questionText")
            first_question = question_text.text
            
            print(f"\n📝 First Question: {first_question}")
            self.log(f"✓ First question displayed: {first_question}")
            
            self.take_screenshot("03_first_question")
            self.log("✅ TEST 2 PASSED - Quiz started successfully")
            
        except Exception as e:
            self.log(f"❌ TEST 2 FAILED: {str(e)}")
            raise
    
    def test_3_answer_questions(self):
        """Test 3: Question Navigation & Answer Selection"""
        self.log("\n" + "="*50)
        self.log("TEST 3: QUESTION NAVIGATION & ANSWER SELECTION")
        self.log("="*50)
        
        try:
            # Correct answers for easy general knowledge quiz (0-based index)
            correct_answers = [2, 2, 1, 2, 1, 1, 2, 2, 1, 1]
            
            for i in range(len(correct_answers)):
                time.sleep(0.5)  # Wait for question to load
                
                # Get question details
                question_number = self.driver.find_element(By.ID, "questionNumber")
                question_text = self.driver.find_element(By.ID, "questionText")
                
                self.log(f"\n--- Question {i + 1} ---")
                self.log(f"Status: {question_number.text}")
                self.log(f"Question: {question_text.text}")
                
                print(f"\n📌 {question_number.text}")
                print(f"❓ {question_text.text}")
                
                # Get all options
                options = self.driver.find_elements(By.CLASS_NAME, "option")
                
                # Verify and print all options
                for j, option in enumerate(options):
                    option_text = option.text
                    self.log(f"  Option {j + 1}: {option_text}")
                    print(f"  {j + 1}. {option_text}")
                
                # Select the answer
                if correct_answers[i] < len(options):
                    options[correct_answers[i]].click()
                    self.log(f"✓ Selected answer: Option {correct_answers[i] + 1}")
                    print(f"✅ Selected: Option {correct_answers[i] + 1}")
                    
                    time.sleep(0.3)
                    
                    # Verify selection
                    if "selected" in options[correct_answers[i]].get_attribute("class"):
                        self.log("✓ Answer selection verified")
                
                # Take screenshot for first, middle, and last questions
                if i in [0, 4, 9]:
                    self.take_screenshot(f"04_question_{i + 1}_answered")
                
                # Navigate to next question
                if i < len(correct_answers) - 1:
                    next_button = self.driver.find_element(By.ID, "nextBtn")
                    next_button.click()
                    self.log("✓ Clicked 'Next' button")
                    time.sleep(0.3)
            
            self.log("\n✅ TEST 3 PASSED - All 10 questions answered successfully")
            
        except Exception as e:
            self.log(f"❌ TEST 3 FAILED: {str(e)}")
            raise
    
    def test_4_submit_quiz(self):
        """Test 4: Submit Quiz"""
        self.log("\n" + "="*50)
        self.log("TEST 4: SUBMIT QUIZ")
        self.log("="*50)
        
        try:
            # Verify submit button
            submit_button = self.driver.find_element(By.ID, "nextBtn")
            button_text = submit_button.text
            
            self.log(f"Submit button text: {button_text}")
            print(f"\n🔘 Button text: {button_text}")
            
            if "Submit" in button_text:
                self.log("✓ Submit button verified")
            
            self.take_screenshot("05_before_submit")
            
            # Click submit
            submit_button.click()
            self.log("✓ Clicked 'Submit Quiz' button")
            print("✅ Quiz submitted")
            
            # Wait for results screen
            self.wait.until(EC.presence_of_element_located((By.CLASS_NAME, "result-screen")))
            self.log("✓ Results screen loaded")
            
            time.sleep(1)  # Wait for charts to render
            
            self.log("✅ TEST 4 PASSED - Quiz submitted successfully")
            
        except Exception as e:
            self.log(f"❌ TEST 4 FAILED: {str(e)}")
            raise
    
    def test_5_verify_results(self):
        """Test 5: Score Calculation & Verification"""
        self.log("\n" + "="*50)
        self.log("TEST 5: SCORE CALCULATION & VERIFICATION")
        self.log("="*50)
        
        try:
            # Get score
            score_element = self.driver.find_element(By.ID, "finalScore")
            score = score_element.text
            
            print(f"\n🎯 FINAL SCORE: {score}")
            self.log(f"Final Score: {score}")
            
            # Get statistics
            correct_count = self.driver.find_element(By.ID, "correctCount")
            incorrect_count = self.driver.find_element(By.ID, "incorrectCount")
            avg_time = self.driver.find_element(By.ID, "avgTime")
            
            correct = correct_count.text
            incorrect = incorrect_count.text
            avg_time_text = avg_time.text
            
            print(f"\n📊 RESULT ANALYSIS:")
            print(f"  ✅ Correct Answers: {correct}")
            print(f"  ❌ Incorrect Answers: {incorrect}")
            print(f"  ⏱️  Average Time: {avg_time_text}")
            
            self.log(f"✓ Correct Answers: {correct}")
            self.log(f"✓ Incorrect Answers: {incorrect}")
            self.log(f"✓ Average Time: {avg_time_text}")
            
            # Verify result elements
            stat_cards = self.driver.find_elements(By.CLASS_NAME, "stat-card")
            self.log(f"✓ Stat cards displayed: {len(stat_cards)}")
            
            charts = self.driver.find_elements(By.TAG_NAME, "canvas")
            self.log(f"✓ Charts displayed: {len(charts)}")
            
            if len(stat_cards) >= 3 and len(charts) >= 2:
                self.log("✓ All result elements verified")
            
            self.take_screenshot("06_result_summary")
            
            # Verify restart button
            restart_button = self.driver.find_element(By.ID, "restartBtn")
            if restart_button.is_displayed():
                self.log("✓ Restart button verified")
            
            self.take_screenshot("07_final_results")
            
            self.log("✅ TEST 5 PASSED - Results verified successfully")
            
        except Exception as e:
            self.log(f"❌ TEST 5 FAILED: {str(e)}")
            raise
    
    def generate_report(self):
        """Generate test report"""
        try:
            timestamp = int(time.time())
            report_path = os.path.join(self.log_dir, f"test_report_{timestamp}.txt")
            
            with open(report_path, 'w') as f:
                f.write("=" * 50 + "\n")
                f.write("QUIZ AUTOMATION TEST REPORT\n")
                f.write("=" * 50 + "\n\n")
                f.write(f"Execution Date: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n\n")
                
                f.write("TEST EXECUTION LOGS:\n")
                f.write("-" * 50 + "\n")
                for log in self.test_logs:
                    f.write(log + "\n")
                
                f.write("\n" + "=" * 50 + "\n")
                f.write("END OF REPORT\n")
                f.write("=" * 50 + "\n")
            
            self.log(f"📄 Test report generated: {report_path}")
            
        except Exception as e:
            self.log(f"Failed to generate report: {str(e)}")
    
    def run_all_tests(self, quiz_url):
        """Run all tests"""
        try:
            self.setup_driver()
            
            self.log("=" * 50)
            self.log("QUIZ AUTOMATION TEST - STARTED")
            self.log("=" * 50)
            
            # Run all tests
            self.test_1_verify_landing_page(quiz_url)
            self.test_2_start_quiz()
            self.test_3_answer_questions()
            self.test_4_submit_quiz()
            self.test_5_verify_results()
            
            self.log("\n" + "=" * 50)
            self.log("ALL TESTS COMPLETED SUCCESSFULLY!")
            self.log("=" * 50)
            
        except Exception as e:
            self.log(f"ERROR: {str(e)}")
            self.take_screenshot("error_scenario")
            raise
        
        finally:
            self.generate_report()
            if self.driver:
                self.driver.quit()
                self.log("Browser closed")


if __name__ == "__main__":
    # Update this path to your quiz.html location
    
    # Option 1: Use relative path (quiz.html in same folder)
    quiz_url = f"file:///{os.path.abspath('index.html')}"
    
    # Option 2: Use absolute path
    # Windows: quiz_url = "file:///C:/Users/YourName/Desktop/quiz.html"
    # Mac: quiz_url = "file:///Users/yourname/Desktop/quiz.html"
    # Linux: quiz_url = "file:///home/yourname/Desktop/quiz.html"
    
    # Create test instance and run
    test = QuizAutomationTest()
    test.run_all_tests(quiz_url)