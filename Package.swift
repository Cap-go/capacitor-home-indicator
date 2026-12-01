// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "CapgoCapacitorHomeIndicator",
    platforms: [.iOS(.v16)],
    products: [
        .library(
            name: "CapgoCapacitorHomeIndicator",
            targets: ["CapgoHomeIndicatorPlugin"])
    ],
    dependencies: [
        .package(url: "https://github.com/ionic-team/capacitor.git", from: "9.0.0")
    ],
    targets: [
        .target(
            name: "CapgoHomeIndicatorPlugin",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor")
            ],
            path: "ios/Sources/CapgoHomeIndicatorPlugin"),
        .testTarget(
            name: "CapgoHomeIndicatorPluginTests",
            dependencies: ["CapgoHomeIndicatorPlugin"],
            path: "ios/Tests/CapgoHomeIndicatorPluginTests")
    ]
)
