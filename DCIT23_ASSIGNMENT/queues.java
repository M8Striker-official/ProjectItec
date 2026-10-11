// <<Adam Crian M. Catungal 251013508>>
// <<BSIT 1-5>>
// <<DCIT23 – Computer Programming 2
package DCIT23_ASSIGNMENT;
import java.util.Queue;
import java.util.LinkedList;

public class queues {
    public static void main(String[] args) {
        
        Queue<String> queue = new LinkedList<String>();
        queue.offer("Adam");
        queue.offer("Archie");
        queue.offer("Aaron");
        queue.offer("Arvin");
        System.out.println("Is the line empty? "+queue.isEmpty());
        System.out.println("Number of People in line: "+queue.size());
        System.out.println("People in Line: "+queue);
        queue.poll();
        System.out.println("Is the line empty? "+queue.isEmpty());
        System.out.println("Number of People in line: "+queue.size());
        System.out.println("People in Line: "+queue);
        queue.poll();
        queue.poll();
        queue.poll();
        System.out.println("Is the line empty? "+queue.isEmpty());
        System.out.println("Number of People in line: "+queue.size());
        System.out.println("People in Line: "+queue);
    }
}
