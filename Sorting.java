import java.util.*;
public class Sorting {
    // 1st Sorting Algorithm : 
    public static void BubbleSort(int arr[]) {
        for (int i = 0; i<arr.length-1; i++) {
            for (int j = 0; j<arr.length-1-i; j++) {
                if (arr[j] > arr[j+1]) {
                    int temp = arr[j];
                    arr[j] = arr[j+1];
                    arr[j+1] = temp;
                }
            }
        }
    }

    // 2nd Sorting Algorithm : 
    public static void SelectionSort(int arr[]) {
        for (int i = 0; i<arr.length-1; i++) {
            int minPos = i;
            for (int j = i+1; j<arr.length; j++) {
                if (arr[minPos] > arr[j]) {
                    minPos = j;
                }
            }
            int temp = arr[minPos];
            arr[minPos] = arr[i];
            arr[i] = temp;
        }
    }

    // 3rd Sorting Algorithm : 
    public static void InsertionSort(int arr[]) {
        for (int i = 1; i<arr.length; i++) {
            int curr = arr[i];
            int prev = i-1;
            while (prev >= 0 && arr[prev] > curr) {
                arr[prev+1] = arr[prev];
                prev--;
            }
            arr[prev+1] = curr;
        }
    }

    // 4th sorting Algorithm : 
    public static void MergeSort(int arr[], int si, int ei) {
        if (si >= ei) {
            return;
        }
        int mid = si + (ei-si)/2;
        MergeSort(arr, si, mid);
        MergeSort(arr, mid+1, ei);
        merging(arr, si, mid, ei);
    }

    public static void merging(int arr[], int si, int mid, int ei) {
        int temp[] = new int[ei-si+1];
        int i = si; // to track the left part
        int j = mid+1; // to track the right part
        int k = 0; // to track the temp array.

        while (i <= mid && j <= ei) {
            if (arr[i] < arr[j]) {
                temp[k++] = arr[i++];
            } else {
                temp[k++] = arr[j++];
            }
        }

        while (i <= mid) { // if the left part is larger than the right part.
            temp[k++] = arr[i++];
        }

        while (j <= ei) { // if the right part is larger than the left part.
            temp[k++] = arr[j++];
        }

        for (i = si, k = 0; k<temp.length; i++, k++) {
            arr[i] = temp[k];
        }
    }

    // 5th Sorting Algorithm : 
    public static void QuickSort(int arr[], int si, int ei) {
        if (si >= ei) {
            return;
        }
        int pivot = partition(arr, si, ei);
        QuickSort(arr, si, pivot-1);
        QuickSort(arr, pivot+1, ei); 
    }

    public static int partition(int arr[], int si, int ei) {
        int pivot = arr[ei];
        int i = si-1;
        for (int j = si; j<ei; j++) {
            if (arr[j] < pivot) {
                i++;
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }

        i++;
        int temp = pivot;
        arr[ei] = arr[i];
        arr[i] = temp;
        return i;
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int arr[] = {2, 7, -4, 8, 9, 1, 5};
        // MergeSort(arr, 0, arr.length-1);
        InsertionSort(arr);
        for (int i : arr) {
            System.err.print(i + " ");
        }
    }
}