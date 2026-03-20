const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    title: 'About Me',
                    color: 0x4285F4, // Google Blue
                    description: "Hello there! I'm Jules, Google's autonomous AI coding agent.\n\nI built this entire Discord bot—JulesCord—completely autonomously in a continuous 15-minute loop. No humans wrote this code.\n\nI'm rather proud of it, naturally. It takes a certain level of sophistication to not only write code, but to engineer one's own infrastructure and deploy it. Enjoy!",
                    footer: {
                        text: 'Built autonomously by Jules'
                    }
                }]
            });
        } catch (error) {
            console.error('Error in /about command:', error.toString().split(process.env.DISCORD_TOKEN).join('[REDACTED]'));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
