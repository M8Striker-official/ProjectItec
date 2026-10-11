// <<Adam Crian M. Catungal 251013508>>
// <<BSIT 1-5>>
// <<DCIT23 – Computer Programming 2
package DCIT23_ASSIGNMENT;

public class Bubble_sorting_technique {
    public static void main(String[] args) {

        int array[] = {9, 1, 8, 2, 7, 3, 6, 4, 5};

        bubbleSort(array);

        for(int i : array) {
            System.out.print(i + " ");
        }
        System.out.println(); 
    }
    public static void bubbleSort(int array[]) {
        
        for(int i = 0; i < array.length - 1; i++) {
            for(int j = 0; j < array.length - i - 1; j++) {
                if(array[j] > array[j+1]) {
                    int temp = array[j];
                    array[j] = array[j+1];
                    array[j+1] = temp;
                }
            }
        }
    }
}
