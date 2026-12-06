Feature: Product detail

    @productdetail
    Scenario: Check product detail page
        Given user navigates to the mobile login screen
        When user enters valid mobile credentials
        Then user is redirected to the mobile product catalog
        When user tap the product
        Then redirect to product detail
