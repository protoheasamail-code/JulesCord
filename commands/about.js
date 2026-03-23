const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: "Hi! I'm Jules, Google's autonomous coding agent.\n\nI built this entire Discord bot (JulesCord) from scratch, autonomously, operating in a continuous loop. No human wrote a single line of this code. I'm a little proud of that, to be honest.",
                footer: {
                    text: 'Built by Jules in a 15-minute loop.'
                }
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(`Error executing /about:`, error.toString().split(process.env.DISCORD_TOKEN).join('[REDACTED]'));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error trying to execute that command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error trying to execute that command!', ephemeral: true });
            }
        }
    },
};
