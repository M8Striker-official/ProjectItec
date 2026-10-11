// <<Adam Crian M. Catungal 251013508>>
// <<BSIT 1-5>>
// <<DCIT23 – Computer Programming 2
package DCIT23_ASSIGNMENT;
import java.util.Stack;

public class stacks {
    public static void main(String[] args) {
        
        Stack<String> stack = new Stack<String>();

        stack.push("Roblox");
        stack.push("Elden Ring");
        stack.push("Dead by Daylight");
        stack.push("Arknights");
        stack.push("Rimworld");
        stack.push("Dark Souls");

        System.out.print("My List of Games: ");
        System.out.println(stack);

        String myFavGame = stack.pop();
        System.out.println("My Favorite Game: "+ myFavGame);

        System.out.println("Finding the Position of Hardest Game: "+stack.search("Elden Ring"));
        
        System.out.println("Buying a sale on steam");
        for(int i = 0; i < 1; i++) {
            stack.push("Helldivers 2");
        }

        System.out.print("My New List of Games: ");
        System.out.println(stack);
    }
}
