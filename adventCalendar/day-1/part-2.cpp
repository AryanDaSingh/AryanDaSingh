#include <bits/stdc++.h>
using namespace std;

int main() {
    unordered_map<int, int> nums;

    int n;
    while (cin >> n) {
        nums[n]++;
    }

    vector<vector<int>> matrix;
    for (const auto& [k, v] : nums) {
        matrix.push_back({k, v});
    }

    int col = 1;
    sort(matrix.begin(), matrix.end(),
        [col](const vector<int>& a, const vector<int>& b) {
            return a[col] < b[col]; });

    int product = 1;
    for (int i = 0; i < 3; i++) {
        product *= matrix[i][0];
    }
    cout << product << endl;

    return 0;
}