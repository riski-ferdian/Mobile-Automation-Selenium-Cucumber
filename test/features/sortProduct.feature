Feature: Sort product

    @sortproduct
    Scenario Outline: sort product z to a
        Given user navigates to the mobile login screen
        When user enters valid mobile credentials
        Then user is redirected to the mobile product catalog
        When user sort product "<value>"
        Then dropdown option should be "<activeDropdwon>"
        Examples:
        | value | activeDropdwon |
        | Name - Ascending | Name - Ascending |
        | Name - Descending | Name - Descending |
        | Price - Ascending | Price - Ascending |
        | Price - Descending | Price - Descending |