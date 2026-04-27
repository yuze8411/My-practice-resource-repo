#include <stdio.h>

int min(int a, int b) {
    return a < b ? a : b;
}

double findMedianSortedArrays(int A[], int B[], int n) {
    if (n <= 0) return -1;
    if (n == 1) return (A[0] + B[0]) / 2.0;
    if (n == 2) {
        int max_val = A[0] > B[0] ? A[0] : B[0];
        int min_val = A[1] < B[1] ? A[1] : B[1];
        return (max_val + min_val) / 2.0;
    }

    int m1, m2; 
    int startA = 0, endA = n - 1;
    int startB = 0, endB = n - 1;

    while (startA < endA && startB < endB) {
        int midA = startA + (endA - startA) / 2;
        int midB = startB + (endB - startB) / 2;

        m1 = A[midA];
        m2 = B[midB];

        if (m1 == m2) {
            return m1;
        }

        if (m1 < m2) {
            if ((endA - startA + 1) % 2 == 0) { 
                startA = midA + 1; 
                endB = midB;       
            } else { 
                startA = midA;    
                endB = midB;     
            }
        } else {
            if ((endB - startB + 1) % 2 == 0) {
                startB = midB + 1;
                endA = midA;
            } else { 
                startB = midB;
                endA = midA;
            }
        }
    }
    return (A[startA] + B[startB]) / 2.0;
}

int main() {
    int A[] = {1, 3, 5, 7, 9};
    int B[] = {2, 4, 6, 8, 10};
    int n = sizeof(A) / sizeof(A[0]);

    printf("中位数是: %.2f\n", findMedianSortedArrays(A, B, n));
    return 0;
}