public class output4 {
    public static void main(String[] args) {
        int n = 3;
        int x;
        int y;
        int i;

        for (x=1; x<=n; x++) {
            for (y=1; y<=x; y++) {
                System.out.print("");
                }
            for (i=1; i<=n-x+1; i++) {
                System.out.print(i + " ");
                }
            System.out.println();
        }
    }
}
