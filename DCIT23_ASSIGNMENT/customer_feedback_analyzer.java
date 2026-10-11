// <<Adam Crian M. Catungal 251013508>>
// <<BSIT 1-5>>
// <<DCIT23 – Computer Programming 2
package DCIT23_ASSIGNMENT;
import java.util.Scanner;

public class customer_feedback_analyzer {
    public static void main (String[] args) {
        Scanner input = new Scanner(System.in);

        System.out.print("Enter customer feedback: ");
        String feedback = input.nextLine();
        String cleaned = feedback.trim().toLowerCase();
        System.out.println("\nCleaned Feedback");
        System.out.println(cleaned);
        String[] words = cleaned.split("\\s+");
        int wordCount = words.length;
        int sentenceCount = 0;
        for (int i=0; i <cleaned.length(); i++) {
            char ch = cleaned.charAt(i);
            if (ch == '.' || ch == '!' || ch == '?') {
                sentenceCount++;
            }
        }

        int goodCount = 0, excellentCount = 0, badCount = 0, lateCount = 0;

        for (String word : words) {
            word = word.replaceAll("[^a-z]", "");

            if (word.equals("good")) goodCount++;
            if (word.equals("excellent")) excellentCount++;
            if (word.equals("bad")) badCount++;
            if (word.equals("late")) lateCount++;
        }

        String longestWord = "";
        for (String word : words) {
            String cleanWord = word.replaceAll("[^a-z]", "");
            if (cleanWord.length() > longestWord.length()) {
                longestWord = cleanWord;
            }
        }

        String updatedFeedback = cleaned.replace("bad", "poor")
                                        .replace("late", "delayed");
        int positiveCount = goodCount+excellentCount;
        int negativeCount = badCount+lateCount;

        String sentiment;
        if (positiveCount > negativeCount) {
            sentiment = "Positive Feedback";
        } else {
            sentiment = "Negative Feedback";
        }

        System.out.println("\nTotal Words: "+wordCount);
        System.out.println("Total Sentences: "+sentenceCount);
        System.out.println("\nKeyword Counts: ");
        System.out.println("'good': "+goodCount);
        System.out.println("'excellent': "+excellentCount);
        System.out.println("'bad': "+badCount);
        System.out.println("'late': "+lateCount);
        System.out.println("\nLongest Word: "+longestWord);
        System.out.println("\nUpdated Feedback: ");
        System.out.println(updatedFeedback);
        System.out.println("\nSentiment: "+sentiment);
    }
}
