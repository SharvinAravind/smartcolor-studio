import Nat "mo:core/Nat";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Application-specific types
  public type Theme = {
    #animals;
    #vehicles;
    #fairyTales;
    #seasons;
  };

  public type PrintFormat = {
    #pdf;
    #a4;
    #a5;
    #usLetter;
    #european;
  };

  public type BookConfig = {
    id : Nat;
    userId : Principal;
    age : Nat;
    theme : Theme;
    pageCount : Nat;
    includePuzzles : Bool;
    includeTracing : Bool;
    includeCertificate : Bool;
    printFormat : PrintFormat;
  };

  public type AgeRules = {
    lineThickness : Float;
    fontSize : Nat;
    complexity : Nat;
    layoutDensity : Float;
    borderStyle : Text;
    puzzleType : Text;
    shadingLevel : Nat;
    instructionLength : Nat;
  };

  module BookConfig {
    public func compareByAge(season1 : BookConfig, season2 : BookConfig) : Order.Order {
      Nat.compare(season1.age, season2.age);
    };
  };

  var bookConfigs = Map.empty<Principal, Map.Map<Nat, BookConfig>>();
  var nextId = 0;

  public shared ({ caller }) func createBookConfig(
    age : Nat,
    theme : Theme,
    pageCount : Nat,
    includePuzzles : Bool,
    includeTracing : Bool,
    includeCertificate : Bool,
    printFormat : PrintFormat,
  ) : async BookConfig {
    if (pageCount == 0) { Runtime.trap("Page count must be greater than 0") };
    if (age < 1 or age > 15) { Runtime.trap("Age must be between 1 and 15") };

    let newConfig : BookConfig = {
      id = nextId;
      userId = caller;
      age;
      theme;
      pageCount;
      includePuzzles;
      includeTracing;
      includeCertificate;
      printFormat;
    };

    let existingBookConfigs = switch (bookConfigs.get(caller)) {
      case (null) { Map.empty<Nat, BookConfig>() };
      case (?configs) { configs };
    };

    existingBookConfigs.add(nextId, newConfig);
    bookConfigs.add(caller, existingBookConfigs);

    nextId += 1;
    newConfig;
  };

  public query ({ caller }) func getBookConfig(id : Nat) : async BookConfig {
    switch (bookConfigs.get(caller)) {
      case (null) {
        Runtime.trap("No configurations found for this user");
      };
      case (?userConfigs) {
        switch (userConfigs.get(id)) {
          case (null) {
            Runtime.trap("Configuration with given ID not found");
          };
          case (?config) {
            config;
          };
        };
      };
    };
  };

  public query ({ caller }) func getAllConfigs() : async [BookConfig] {
    switch (bookConfigs.get(caller)) {
      case (null) {
        [];
      };
      case (?userConfigs) {
        userConfigs.values().toArray().sort(BookConfig.compareByAge);
      };
    };
  };

  public query ({ caller }) func computeAgeRules(age : Nat) : async AgeRules {
    // No authorization check needed - this is a utility function that doesn't access user data
    // Anyone (including guests) can compute age-adaptive rules
    if (age < 1 or age > 15) { Runtime.trap("Age must be between 1 and 15") };

    if (age >= 1 and age <= 2) {
      {
        lineThickness = 6.0;
        fontSize = 26;
        complexity = 1;
        layoutDensity = 0.3;
        borderStyle = "thick_playful";
        puzzleType = "none";
        shadingLevel = 0;
        instructionLength = 3;
      };
    } else if (age >= 3 and age <= 4) {
      {
        lineThickness = 4.5;
        fontSize = 22;
        complexity = 2;
        layoutDensity = 0.4;
        borderStyle = "thick_playful";
        puzzleType = "basic";
        shadingLevel = 0;
        instructionLength = 10;
      };
    } else if (age >= 5 and age <= 6) {
      {
        lineThickness = 3.0;
        fontSize = 18;
        complexity = 3;
        layoutDensity = 0.55;
        borderStyle = "themed";
        puzzleType = "medium";
        shadingLevel = 1;
        instructionLength = 20;
      };
    } else if (age >= 7 and age <= 9) {
      {
        lineThickness = 2.0;
        fontSize = 16;
        complexity = 4;
        layoutDensity = 0.65;
        borderStyle = "themed";
        puzzleType = "structured";
        shadingLevel = 2;
        instructionLength = 30;
      };
    } else if (age >= 10 and age <= 12) {
      {
        lineThickness = 1.5;
        fontSize = 14;
        complexity = 5;
        layoutDensity = 0.75;
        borderStyle = "minimal";
        puzzleType = "advanced";
        shadingLevel = 2;
        instructionLength = 50;
      };
    } else {
      {
        lineThickness = 1.0;
        fontSize = 13;
        complexity = 6;
        layoutDensity = 0.85;
        borderStyle = "minimal";
        puzzleType = "advanced";
        shadingLevel = 3;
        instructionLength = 80;
      };
    };
  };
};
