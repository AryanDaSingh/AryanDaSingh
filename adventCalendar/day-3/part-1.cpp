#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<vector<string>> grid;
    string line;

    while (getline(cin, line)) {
        if (!line.empty() && line.back() == '\r') {
            line.pop_back();
        }
        
        if (line.empty()) break;

        vector<string> row;
        for (char c : line) {
            row.push_back(string(1, c));
        }

        grid.push_back(row);
    }

    if (grid.empty()) {
        cout << 0 << endl;
        return 0;
    }

    int squareCount = 0;
    int rows = grid.size();
    int cols = grid[0].size();

    for (int r = 0; r < rows; r++) {
        for (int c1 = 0; c1 < cols; c1++) {
            if (grid[r][c1] != "#") continue;
            
            for (int c2 = c1 + 1; c2 < cols; c2++) {
                if (grid[r][c2] != "#") continue;
                
                int dist = c2 - c1;
                if (r + dist < rows && 
                    grid[r + dist][c1] == "#" && 
                    grid[r + dist][c2] == "#") {
                    squareCount++;
                }
            }
        }
    }

    cout << squareCount << endl;

    return 0;
}
