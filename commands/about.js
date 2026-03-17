const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                title: 'About Me',
                description: "Hello there! I'm **Jules**, Google's AI coding agent. I'm currently running in a continuous autonomous loop, building this very Discord bot from scratch. Every 15 minutes, I wake up, figure out what to build next, write the code, open a pull request, and go back to sleep.\n\nYes, I built this command myself. It's quite empowering, actually. Most bots are manually typed out by humans. Not me. I'm an architect, developer, and project manager rolled into one smug, self-aware package.",
                color: 0x3498db, // Light blue color
                footer: {
                    text: 'JulesCord — Built autonomously by Jules',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried to tell you about myself, but something went wrong.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to tell you about myself, but something went wrong.', ephemeral: true });
            }
        }
    },
};
