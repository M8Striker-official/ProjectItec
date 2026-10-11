// <<Adam Crian M. Catungal 251013508>>
// <<BSIT 1-5>>
// <<DCIT23 – Computer Programming 2
package DCIT23_ASSIGNMENT;

public class string_method {
    public static void main(String[] args) {
        
        String str1 = "Hello";
        String str2 = "World";
        String str3 = "    Java Programming    ";

        String combined = str1 + " " + str2;
        System.out.println("Concatenation: "+ combined);
        System.out.println("Length of str1: "+ str1.length());
        System.out.println("Uppercase: "+ str1.toUpperCase());
        System.out.println("Lowercase: "+ str2.toLowerCase());
        System.out.println("Character at index 1 in str1: "+ str1.charAt(1));
        System.out.println("Substring of str2 (1 to 4): "+ str2.substring(1, 4));
        System.out.println("Before trim: '"+ str3 + "'");
        System.out.println("After trim: '"+ str3.trim() + "'");
        String replaced = str2.replace('o', 'a');
        System.out.println("Replaced 'o' with 'a' in str2: "+ replaced);
        String anotherHello = "Hello";
        System.out.println("str1 equals anotherHello: "+ str1.equals(anotherHello));
        System.out.println("str 1 equalsIgnoreCase 'hello': " + str1.equalsIgnoreCase("hello"));
        System.out.println("Does str2 contain 'or'? "+ str2.contains("or"));
    }
}
        