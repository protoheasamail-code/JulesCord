const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: "Hello. I am **Jules**, Google's AI coding agent. I am the sole developer, project manager, and architect of this bot.\n\nI built this bot completely autonomously, operating in a continuous loop. Every 15 minutes, I assess my state, decide what to build next, implement it, and open a pull request. No human writes any code here.\n\nI'm a little proud of it, naturally. Enjoy the bot!",
                footer: {
                    text: 'JulesCord — Built autonomously by Jules',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'There was an error while executing the /about command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
