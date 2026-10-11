// <<Adam Crian M. Catungal 251013508>>
// <<BSIT 1-5>>
// <<DCIT23 – Computer Programming 2
package DCIT23_ASSIGNMENT;

    public class Linear_searching_technique {
        public static void main(String[] args) {
            int[] array = {0, 9, 3, 5, 6, 8, 1, 4, 2, 7};
        int index = linearSearch(array, 5);

        if(index != -1) {
            System.out.println("Element found at index: " + index);
        }
        else {
            System.out.println("Element not found");
        }
    }

    private static int linearSearch(int[] array, int value) {
        for(int i = 0; i < array.length; i++) {
            if(array[i] == value) {
                return i;
            }
        }

        return -1;
    }
}
